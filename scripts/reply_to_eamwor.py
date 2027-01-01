#!/usr/bin/env python3
"""Preview or reply to unread Gmail messages carrying the EamWor label."""

from __future__ import annotations

import argparse
import base64
import json
import re
import sys
from email.header import decode_header, make_header
from email.message import EmailMessage
from email.utils import parseaddr
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError


ROOT = Path(__file__).resolve().parents[1]
PRIVATE_DIR = ROOT / "credentials"
CLIENT_FILE = PRIVATE_DIR / "gmail-oauth-client.json"
TOKEN_FILE = PRIVATE_DIR / "gmail-token.json"
PROCESSED_FILE = PRIVATE_DIR / "eamwor-replied-message-ids.json"
LABEL_NAME = "EamWor"
SCOPES = ["https://www.googleapis.com/auth/gmail.modify"]


class _TextOnly(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []

    def handle_data(self, data: str) -> None:
        if data.strip():
            self.parts.append(data.strip())


def decode_header_value(value: str | None) -> str:
    if not value:
        return ""
    try:
        return str(make_header(decode_header(value)))
    except (LookupError, UnicodeError, ValueError):
        return value


def decode_data(data: str | None) -> str:
    if not data:
        return ""
    raw = base64.urlsafe_b64decode(data + "=" * (-len(data) % 4))
    return raw.decode("utf-8", errors="replace")


def plain_body(payload: dict[str, Any]) -> str:
    """Prefer text/plain; fall back to stripped HTML for multipart messages."""
    plain_parts: list[str] = []
    html_parts: list[str] = []

    def visit(part: dict[str, Any]) -> None:
        mime_type = part.get("mimeType", "")
        data = (part.get("body") or {}).get("data")
        if data:
            decoded = decode_data(data)
            if mime_type == "text/plain":
                plain_parts.append(decoded)
            elif mime_type == "text/html":
                html_parts.append(decoded)
        for child in part.get("parts", []) or []:
            visit(child)

    visit(payload)
    if plain_parts:
        return "\n".join(plain_parts).strip()
    if html_parts:
        parser = _TextOnly()
        parser.feed("\n".join(html_parts))
        return "\n".join(parser.parts).strip()
    return ""


def header_map(payload: dict[str, Any]) -> dict[str, str]:
    result: dict[str, str] = {}
    for item in payload.get("headers", []) or []:
        name = str(item.get("name", "")).lower()
        if name:
            result[name] = decode_header_value(item.get("value", ""))
    return result


def first_name(from_header: str, message_text: str = "") -> str:
    display_name, _ = parseaddr(from_header)
    clean = re.sub(r"\s+", " ", display_name).strip()
    if not clean:
        match = re.search(r"(?im)^\s*name\s*:\s*(.+?)\s*$", message_text)
        clean = re.sub(r"\s+", " ", match.group(1)).strip() if match else ""
    return clean.split(" ", 1)[0] if clean else "there"


def excerpt(message_text: str) -> str:
    clean = re.sub(r"\s+", " ", message_text).strip()
    if not clean:
        return "your thoughtful note"
    return clean[:150] + ("…" if len(clean) > 150 else "")


def submitted_note(message_text: str) -> str:
    match = re.search(
        r"(?is)(?:^|\n)their message\s*:\s*(.*?)(?=\n\s*A fresh possibility|\Z)",
        message_text,
    )
    return match.group(1).strip() if match else message_text


def reply_content(name: str, note: str) -> tuple[str, str]:
    text = (
        f"Hi {name},\n\n"
        "Thank you for reaching out and taking the time to share your perspective. "
        "I’m genuinely glad you contacted me. I’ve read your note and appreciate "
        f"what you shared: “{note}”\n\n"
        "Your message is with me. I’ll review it personally and get back to you "
        "in the next few days so we can continue the conversation.\n\n"
        "Thank you again for getting in touch.\n\n"
        "Warmly,\n"
        "Shaurya Maan\n"
        "EamWor"
    )

    safe_name = escape(name)
    safe_note = escape(note)
    html = f"""<!doctype html>
<html lang="en">
  <body style="margin:0;background:#eef3ee;color:#17231b;font-family:Arial,Helvetica,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
      Thank you for contacting Shaurya. Your note is received and a personal reply will follow in the next few days.
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eef3ee;padding:32px 12px;">
      <tr><td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #dce6dc;border-radius:18px;overflow:hidden;">
          <tr><td style="padding:30px 34px;background:#10251b;color:#f5f8f2;border-bottom:3px solid #c6ed72;">
            <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#c6ed72;font-weight:bold;">EAMWOR&nbsp;&nbsp; / &nbsp;&nbsp;A PERSONAL NOTE</div>
            <h1 style="margin:20px 0 0;font-size:28px;line-height:1.2;font-weight:600;">Thank you for getting in touch.</h1>
          </td></tr>
          <tr><td style="padding:34px;">
            <p style="margin:0 0 18px;font-size:17px;line-height:1.65;">Hi {safe_name},</p>
            <p style="margin:0 0 18px;font-size:16px;line-height:1.75;color:#37443a;">Thank you for reaching out and sharing your perspective. I’m genuinely glad you contacted me.</p>
            <div style="margin:22px 0;padding:18px 20px;background:#f3f7ef;border-left:3px solid #a7cf50;border-radius:0 10px 10px 0;color:#43503f;font-size:15px;line-height:1.65;">“{safe_note}”</div>
            <p style="margin:0 0 18px;font-size:16px;line-height:1.75;color:#37443a;">Your message is with me. I’ll review it personally and get back to you in the next few days so we can continue the conversation.</p>
            <p style="margin:0 0 24px;font-size:16px;line-height:1.75;color:#37443a;">Thank you again for getting in touch.</p>
            <p style="margin:0;font-size:16px;line-height:1.7;color:#17231b;">Warmly,<br /><strong>Shaurya Maan</strong><br /><span style="color:#718071;">EamWor</span></p>
          </td></tr>
          <tr><td style="padding:18px 34px;background:#f7f9f6;border-top:1px solid #e4ebe2;color:#748174;font-size:12px;line-height:1.6;">A personal reply from Shaurya Maan · EamWor</td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>"""
    return text, html


def gmail_service() -> Any:
    PRIVATE_DIR.mkdir(parents=True, exist_ok=True)
    if not CLIENT_FILE.is_file():
        raise FileNotFoundError(
            f"OAuth client file not found: {CLIENT_FILE}\n"
            "Create a Desktop OAuth client in Google Cloud and save its JSON there."
        )

    credentials = None
    if TOKEN_FILE.is_file():
        credentials = Credentials.from_authorized_user_file(str(TOKEN_FILE), SCOPES)
    if not credentials or not credentials.valid:
        if credentials and credentials.expired and credentials.refresh_token:
            credentials.refresh(Request())
        else:
            flow = InstalledAppFlow.from_client_secrets_file(str(CLIENT_FILE), SCOPES)
            credentials = flow.run_local_server(port=0)
        TOKEN_FILE.write_text(credentials.to_json(), encoding="utf-8")

    return build("gmail", "v1", credentials=credentials, cache_discovery=False)


def get_label_id(service: Any, label_name: str) -> str | None:
    labels = service.users().labels().list(userId="me").execute().get("labels", [])
    for label in labels:
        if label.get("name") == label_name:
            return label["id"]
    return None


def load_processed_ids() -> set[str]:
    if not PROCESSED_FILE.is_file():
        return set()
    try:
        data = json.loads(PROCESSED_FILE.read_text(encoding="utf-8"))
        return {str(item) for item in data if isinstance(item, str)}
    except (OSError, json.JSONDecodeError):
        print(f"Warning: unable to read {PROCESSED_FILE}; continuing without local deduplication.", file=sys.stderr)
        return set()


def save_processed_ids(processed: set[str]) -> None:
    PRIVATE_DIR.mkdir(parents=True, exist_ok=True)
    temporary = PROCESSED_FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps(sorted(processed), indent=2) + "\n", encoding="utf-8")
    temporary.replace(PROCESSED_FILE)


def run(*, send: bool, limit: int) -> int:
    service = gmail_service()
    label_id = get_label_id(service, LABEL_NAME)
    if not label_id:
        print(f'Gmail label "{LABEL_NAME}" was not found. Create it and label the form notifications first.')
        return 1

    profile = service.users().getProfile(userId="me").execute()
    own_email = str(profile.get("emailAddress", ""))
    processed = load_processed_ids()
    page = service.users().messages().list(
        userId="me", labelIds=[label_id, "UNREAD"], maxResults=limit
    ).execute()
    messages = page.get("messages", [])
    if not messages:
        print(f'No unread messages found under the "{LABEL_NAME}" label.')
        return 0

    print(f"Found {len(messages)} unread EamWor message(s). Mode: {'SEND' if send else 'PREVIEW ONLY'}")
    handled = 0
    for listed in messages:
        message_id = listed["id"]
        if message_id in processed:
            print(f"Skipping previously handled Gmail message {message_id}.")
            continue

        message = service.users().messages().get(userId="me", id=message_id, format="full").execute()
        headers = header_map(message.get("payload", {}))
        reply_to = headers.get("reply-to", "").strip()
        recipient = parseaddr(reply_to)[1]
        if not recipient:
            print(f"Skipping {message_id}: no valid Reply-To address was found.")
            continue
        if recipient.casefold() == own_email.casefold():
            print(f"Skipping {message_id}: Reply-To points back to this Gmail account.")
            continue

        original_sender = headers.get("from", "")
        if any(token in original_sender.casefold() for token in ("no-reply", "noreply", "mailer-daemon")):
            print(f"Skipping {message_id}: automated sender detected.")
            continue

        subject = headers.get("subject", "") or "Thank you for contacting EamWor"
        body = plain_body(message.get("payload", {})) or str(message.get("snippet", ""))
        note_excerpt = excerpt(submitted_note(body))
        name = first_name(reply_to, body)
        text, html = reply_content(name, note_excerpt)
        reply_subject = subject if subject.lower().startswith("re:") else f"Re: {subject}"

        print(f"\nTo: {recipient}\nSubject: {reply_subject}\n\n{text}\n")
        if not send:
            handled += 1
            continue

        mime = EmailMessage()
        mime["To"] = recipient
        if own_email:
            mime["From"] = own_email
        mime["Subject"] = reply_subject
        message_id_header = headers.get("message-id", "").strip()
        references = " ".join(headers.get("references", "").split())
        if message_id_header:
            mime["In-Reply-To"] = message_id_header
            mime["References"] = f"{references} {message_id_header}".strip()
        mime.set_content(text)
        mime.add_alternative(html, subtype="html")
        raw = base64.urlsafe_b64encode(mime.as_bytes()).decode("ascii")

        service.users().messages().send(
            userId="me",
            body={"raw": raw, "threadId": message.get("threadId")},
        ).execute()
        processed.add(message_id)
        save_processed_ids(processed)
        service.users().messages().modify(
            userId="me",
            id=message_id,
            body={"removeLabelIds": ["UNREAD"]},
        ).execute()
        handled += 1
        print("Reply sent; original message marked read.")

    if not send:
        print(f"\nPreviewed {handled} message(s). Nothing was sent or marked read. Re-run with --send to reply.")
    else:
        print(f"\nSent {handled} reply/replies.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Reply to unread messages with Gmail label EamWor.")
    parser.add_argument("--send", action="store_true", help="Actually send replies and mark originals as read. Default is preview only.")
    parser.add_argument("--limit", type=int, default=10, help="Maximum messages to process (default: 10; max: 100).")
    args = parser.parse_args()
    if args.limit < 1 or args.limit > 100:
        parser.error("--limit must be between 1 and 100")
    try:
        return run(send=args.send, limit=args.limit)
    except HttpError as error:
        print(f"Gmail API request failed: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
