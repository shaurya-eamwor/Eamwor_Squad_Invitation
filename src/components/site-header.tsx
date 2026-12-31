import Link from "next/link";

const links = [
  ["Our approach", "/about"],
  ["Ideas", "/projects"],
  ["Perspectives", "/stack"],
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
      <Link className="button button-small button-outline" href="/join">Say hello <span aria-hidden="true">↗</span></Link>
    </header>
  );
}
