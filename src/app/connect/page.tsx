import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function ConnectPage() {
  return <><SiteHeader /><main className="subpage"><p className="eyebrow"><i /> 04 / JOIN THE CONVERSATION</p><h1>This is our home.<br /><em>Let’s build what’s next.</em></h1><p className="page-lede">Good leadership begins by listening. We want to hear what matters most to you and your community.</p><div className="contact-card"><span>CAMPAIGN CONTACT</span><h2>We’re getting connected.</h2><p>Official campaign phone, email and social media details will appear here once confirmed. For now, explore the priorities page and discuss what you want this campaign to focus on.</p><a className="under-link" href="/priorities">Review the starter priorities <span>↗</span></a></div><div className="area-pills">{["Atakunmosa East", "Atakunmosa West", "Ilesa East", "Ilesa West"].map((area) => <span key={area}>{area}</span>)}</div></main><SiteFooter /></>;
}
