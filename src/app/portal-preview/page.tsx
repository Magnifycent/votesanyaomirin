import { PortalReportForm } from "@/components/PortalReportForm";

const nav = [["◫", "Overview"], ["♙", "My team"], ["▣", "Field tasks"], ["▤", "Reports"]];

export default function PortalPreviewPage() {
  return <div className="portal-body"><div className="portal-shell"><aside className="portal-sidebar"><a className="portal-logo" href="/portal-preview"><span className="portal-emblem">TO</span><span>PORTAL<small>IJESA SOUTH</small></span></a><div className="portal-nav-label">WORKSPACE</div><nav className="portal-nav">{nav.map(([icon, label], i) => <a key={label} href="/portal-preview" className={`portal-nav-item${i === 3 ? " active" : ""}`}><span>{icon}</span>{label}</a>)}</nav><div className="portal-sidebar-foot"><span className="status-light" /> PREVIEW MODE<br /><a href="/">← PUBLIC CAMPAIGN SITE</a></div></aside><main className="portal-main"><header className="portal-topbar"><div><span className="portal-breadcrumb">FIELD OPERATIONS <b>/</b> REPORTS</span><h1>Field report</h1></div><div className="portal-user"><span className="avatar">U</span><span>Field volunteer<small>Preview workspace</small></span><span className="chevron">⌄</span></div></header><PortalReportForm /></main></div></div>;
}
