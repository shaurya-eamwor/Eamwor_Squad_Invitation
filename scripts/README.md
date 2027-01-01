# EamWor Gmail follow-up

This helper finds unread mail with the Gmail label `EamWor` and prepares a warm, professional reply from Shaurya. It reads the submitter address from the message's `Reply-To` header, which the contact form sets to the visitor's email.

## Set up Gmail access

1. In [Google Cloud Console](https://console.cloud.google.com/), create or select a project and enable the **Gmail API**.
2. Configure the OAuth consent screen. If the app is in testing mode, add the Gmail account that receives EamWor messages as a test user.
3. Create an OAuth client ID for a **Desktop app** and download its JSON file.
4. Put that file at `credentials/gmail-oauth-client.json` in the project folder. The `credentials/` directory is ignored by Git; never upload or share this file.
5. Install Python 3.10 or newer, then from the project folder run:

   ```bash
   python -m venv .venv
   source .venv/bin/activate
   python -m pip install -r scripts/requirements.txt
   ```

   On Windows, activate with `.venv\\Scripts\\activate` instead.

## Preview and send

1. Make sure Gmail has a label named exactly `EamWor` and that the incoming form notifications have that label.
2. Run `python scripts/reply_to_eamwor.py`. The first run opens Google sign-in. It prints the reply preview and does not send or mark anything read.
3. Review the preview. When ready, run `python scripts/reply_to_eamwor.py --send` to send replies and mark successfully handled messages as read. It processes up to 10 messages per run; use `--limit 100` to increase that limit.

The script saves its OAuth token and a local list of replied message IDs under `credentials/`. Keep those private. If you change the Gmail permissions requested by the script, remove `credentials/gmail-token.json` and sign in again.

The script does not call an AI service or database. Each reply thanks the person, acknowledges their note, and says Shaurya will personally follow up in the next few days. Review previews before sending, especially if a message looks automated or unexpected.
