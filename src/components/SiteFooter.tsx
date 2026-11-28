const pages = [
  ["His story", "/story"],
  ["Priorities", "/priorities"],
  ["Election results", "/results"],
  ["Get involved", "/connect"],
];

export function SiteFooter() {
  return (
    <footer className="campaign-footer">
      <div className="campaign-footer-main">
        <a className="campaign-footer-brand" href="/">
          <span className="footer-mark">SO</span>
          <span>SANYA OMIRIN<small>IJESA SOUTH · OSUN STATE</small></span>
        </a>
        <p>Leadership rooted in service. A future shaped by every community.</p>
        <a className="footer-portal-link" href="/portal-preview">FIELD TEAM PORTAL PREVIEW ↗</a>
      </div>
      <div className="campaign-footer-links">
        <span>CAMPAIGN</span>
        {pages.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </div>
      <div className="campaign-footer-links">
        <span>IJESA SOUTH</span>
        <small>Atakunmosa East</small><small>Atakunmosa West</small>
        <small>Ilesa East</small><small>Ilesa West</small>
      </div>
      <div className="campaign-footer-bottom">© {new Date().getFullYear()} Sanya Omirin Campaign · Osun State, Nigeria</div>
    </footer>
  );
}
