import { HomeHero } from "@/components/HomeHero";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const communities = ["Atakunmosa East", "Atakunmosa West", "Ilesa East", "Ilesa West"];
const priorities = [
  { label: "YOUNG PEOPLE", title: "Room to rise.", copy: "Skills, enterprise and real chances for young people to shape their future." },
  { label: "WOMEN", title: "Power to prosper.", copy: "More support for women’s leadership, livelihoods and the families they strengthen." },
  { label: "MEN & FAMILIES", title: "Progress we share.", copy: "Stronger livelihoods, families and communities across Ijesa South." },
];

export default function HomePage() {
  return (
    <main className="home">
      <SiteHeader home />
      <HomeHero />

      <section className="home-communities" aria-label="Communities served">
        <p>ONE CONSTITUENCY. FOUR LOCAL GOVERNMENTS.</p>
        <div>{communities.map((name) => <span key={name}>{name}</span>)}</div>
      </section>

      <section className="home-section home-agenda" id="priorities">
        <div className="home-section-heading">
          <div><p className="home-eyebrow">THE NEXT CHAPTER</p><h2>More opportunity.<br /><em>For all of us.</em></h2></div>
          <p>A stronger Ijesa South makes room for everyone to thrive. Explore the priorities and tell us what matters most in your community.</p>
        </div>
        <div className="home-priority-grid">
          {priorities.map((item, index) => <article className="home-priority-card" key={item.label}>
            <span>0{index + 1} / {item.label}</span><h3>{item.title}</h3><p>{item.copy}</p>
          </article>)}
        </div>
        <a className="home-text-link" href="/priorities">EXPLORE ALL PRIORITIES <span>↗</span></a>
      </section>

      <section className="home-section home-record" id="record">
        <div className="home-record-copy"><p className="home-eyebrow">ACCOUNTABILITY IN SERVICE</p><h2>Real work.<br /><em>Clear evidence.</em></h2><p>Residents deserve a clear account of the work done on their behalf. Verified projects, legislation and community support will be listed with dates, locations and supporting information.</p><a className="home-pill-link" href="/story">VIEW THE SERVICE RECORD <span>↗</span></a></div>
        <div className="home-record-card"><span className="record-status"><i /> RECORD IN PROGRESS</span><strong>Verified achievements are being gathered.</strong><p>We’ll publish confirmed details as they are reviewed.</p><div className="record-line" /><div className="record-foot"><span>IJESA SOUTH</span><span>4 LOCAL GOVERNMENTS</span></div></div>
      </section>

      <section className="home-section home-results" id="results">
        <div><p className="home-eyebrow">ELECTION DAY</p><h2>Results,<br /><em>in the open.</em></h2><p>Polling-unit reports will be shown by area when they are received and reviewed. No figures are posted until reports arrive.</p><a className="home-pill-link" href="/results">VIEW RESULTS BOARD <span>↗</span></a></div>
        <div className="home-results-card"><div className="home-results-top"><span>IJESA SOUTH</span><span><i /> AWAITING REPORTS</span></div><strong>—</strong><p>VOTES REPORTED</p><div className="home-results-areas">{communities.map((name) => <div key={name}><span>{name}</span><b>—</b></div>)}</div></div>
      </section>

      <section className="home-join">
        <p className="home-eyebrow">YOUR VOICE MATTERS</p><h2>Let’s build what’s next,<br /><em>together.</em></h2><p>Share what you want this campaign to focus on in your community.</p><a className="home-pill-link" href="/connect">JOIN THE CONVERSATION <span>↗</span></a>
      </section>
      <SiteFooter />
    </main>
  );
}
