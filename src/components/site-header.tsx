import Link from "next/link";

const links = [
  ["The crew", "/about"],
  ["Build targets", "/projects"],
  ["Our stack", "/stack"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header mx-auto">
      <Link className="wordmark" href="/" aria-label="EamWor Squad home">
        <span className="wordmark-mark">E</span><span>EAMWOR<span className="wordmark-light"> / SQUAD</span></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
      </nav>
      <Link className="button button-small button-outline" href="/join">Claim a seat <span aria-hidden="true">↗</span></Link>
    </header>
  );
}
