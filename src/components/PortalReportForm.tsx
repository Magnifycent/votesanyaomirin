"use client";

import { ChangeEvent, FormEvent, useState } from "react";

export function PortalReportForm() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [notice, setNotice] = useState("");
  function onPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (photo) URL.revokeObjectURL(photo);
    setPhoto(URL.createObjectURL(file));
    setPhotoName(file.name);
  }
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Preview only — no report was sent or saved.");
    window.setTimeout(() => setNotice(""), 4000);
  }
  return <>
    <form className="report-form" onSubmit={onSubmit}>
      <div className="report-progress"><div className="progress-title"><div><span className="step-kicker">SUBMISSION · 01</span><h2>Report from the field</h2></div><span className="draft-chip"><i /> DRAFT</span></div><div className="steps"><span className="step active"><b>1</b> Evidence</span><span className="step-line" /><span className="step active"><b>2</b> Witness</span><span className="step-line" /><span className="step"><b>3</b> Review</span></div></div>
      <section className="location-card"><div className="location-icon">⌖</div><div><span className="card-eyebrow">LOCATION CHECK</span><strong>Location verification preview</strong><p>This demo doesn’t access your device location. Verification will be connected in the secure field portal.</p></div><span className="location-tag">PREVIEW</span></section>
      <div className="report-grid">
        <section className="form-card evidence-card"><div className="card-heading"><div><span className="card-eyebrow">01 · FIELD EVIDENCE</span><h3>Add an evidence photo</h3><p>Take a photo or choose one from your device.</p></div><span className="required-tag">OPTIONAL IN PREVIEW</span></div><label className="upload-zone" htmlFor="evidence-file">{photo ? <img src={photo} alt="Selected evidence" /> : <><span className="camera-icon">▧</span><strong>Capture or select evidence</strong><span>JPG or PNG · one image</span></>}</label><input type="file" id="evidence-file" accept="image/*" capture="environment" hidden onChange={onPhoto} />{photoName && <div className="upload-foot"><span>{photoName}</span><button type="button" className="text-button" onClick={() => { if (photo) URL.revokeObjectURL(photo); setPhoto(null); setPhotoName(""); }}>Remove photo</button></div>}<div className="upload-foot"><span>⌖ &nbsp;Location is not collected in this preview</span></div></section>
        <section className="form-card witness-card"><div className="card-heading"><div><span className="card-eyebrow">02 · WITNESS VERIFICATION</span><h3>Who can confirm this?</h3><p>Add a witness who saw the reported activity.</p></div><span className="witness-icon">♙</span></div><label className="field-label" htmlFor="witness-name">Witness full name <span>*</span></label><input className="text-field" id="witness-name" name="witnessName" placeholder="Enter witness name" required /><label className="field-label" htmlFor="witness-phone">Witness phone number <span>*</span></label><input className="text-field" id="witness-phone" name="witnessPhone" inputMode="tel" placeholder="Enter phone number" required /><label className="field-label" htmlFor="report-note">Report note <small>OPTIONAL</small></label><textarea className="text-field note-field" id="report-note" name="note" placeholder="Add a brief description of what happened" /><p className="privacy-note"><span>ⓘ</span> Witness information stays in this preview. No report is sent.</p></section>
      </div><div className="form-actions"><a className="cancel-link" href="/">Cancel</a><span className="save-status">Demo only · Nothing is submitted</span><button type="submit" className="submit-report">Save report draft <span>→</span></button></div>
    </form>{notice && <div className="portal-toast" role="status" aria-live="polite">{notice}</div>}
  </>;
}
