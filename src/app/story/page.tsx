import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function StoryPage() {
  return <><SiteHeader /><main className="subpage"><p className="eyebrow"><i /> 01 / HIS STORY</p><h1>Leadership should<br />feel <em>close to home.</em></h1><div className="story-layout"><div className="story-photo"><Image src="/images/omirin3.jpg" alt="Hon. Sanya Emmanuel Omirin" fill sizes="(max-width: 700px) 90vw, 40vw" /></div><div className="story-text"><h2>Rooted in Ijesa South.</h2><p>Hon. Sanya Emmanuel Omirin represents Ijesa South Federal Constituency—Atakunmosa East, Atakunmosa West, Ilesa East and Ilesa West—in the House of Representatives.</p><p>This page will share his work in service and the priorities residents raise across the constituency.</p><div className="proof-card"><span>HIS RECORD IN SERVICE</span><b>Verified achievements are being gathered.</b><p>Projects, legislation, oversight and community support will be listed here with dates, locations and supporting information.</p></div></div></div><a className="button dark" href="/priorities">EXPLORE THE NEXT CHAPTER <span>↗</span></a></main><SiteFooter /></>;
}
