"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const areas = ["Atakunmosa East", "Atakunmosa West", "Ilesa East", "Ilesa West"];

export default function ResultsPage() {
  const [area, setArea] = useState("All areas");
  return <><SiteHeader /><main className="subpage"><p className="eyebrow"><i /> 03 / ELECTION DAY</p><h1>Results,<br /><em>in the open.</em></h1><p className="page-lede">Follow polling-unit reports from across Ijesa South as they are submitted during the election.</p><div className="results-board full-board"><div className="board-top"><span>CONSTITUENCY COUNT</span><span>AWAITING REPORTS <i /></span></div><div className="total"><strong>—</strong><span>VOTES REPORTED</span></div><div className="board-rule" /><div className="filter-row"><label htmlFor="area-filter">VIEW AREA</label><select id="area-filter" value={area} onChange={(event) => setArea(event.target.value)}><option>All areas</option>{areas.map((name) => <option key={name}>{name}</option>)}</select></div><div className="area-list">{areas.filter((name) => area === "All areas" || name === area).map((name, index) => <div className="area-row" key={name}><span className="area-number">0{index + 1}</span><span>{name}</span><b>—</b><small>AWAITING REPORTS</small></div>)}</div><p className="results-disclaimer">Polling-unit submissions will be identified by area and reporting status. Figures shown here are campaign reports, not an official declaration.</p></div><p className="draft-note">No polling-unit figures are being reported yet. Live data requires the field portal and secure reporting service.</p></main><SiteFooter /></>;
}
