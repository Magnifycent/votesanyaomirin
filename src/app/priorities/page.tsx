import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const items = [["01 — YOUNG PEOPLE", "Room to rise.", "Skills, enterprise and meaningful opportunities that help young people shape their future."], ["02 — WOMEN", "Power to prosper.", "Backing women’s leadership, livelihoods and the families and communities they strengthen."], ["03 — MEN & FAMILIES", "Progress we share.", "Supporting decent work, stronger households and community life."], ["04 — EVERY COMMUNITY", "Closer to home.", "Listening across four local governments and working for services people can count on."]];

export default function PrioritiesPage() {
  return <><SiteHeader /><main className="subpage"><p className="eyebrow"><i /> 02 / THE NEXT CHAPTER</p><h1>More opportunity.<br /><em>For all of us.</em></h1><p className="page-lede">A stronger constituency means more room to thrive—for young people, women, men, families and every community we call home.</p><div className="plan-list">{items.map(([label, title, text]) => <article key={label}><span>{label}</span><h2>{title}</h2><p>{text}</p></article>)}</div><p className="draft-note">These are starter themes for discussion, not the candidate’s confirmed policy platform. Specific commitments will be added when supplied and approved.</p><a className="button dark" href="/connect">TELL US WHAT MATTERS <span>↗</span></a></main><SiteFooter /></>;
}
