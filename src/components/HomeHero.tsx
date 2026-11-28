"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  ["/images/omirin1.jpg", "Hon. Sanya Emmanuel Omirin"],
  ["/images/omirin2.jpg", "Hon. Omirin meeting national leaders"],
  ["/images/omirin3.jpg", "Hon. Omirin at a constituency event"],
  ["/images/omirin4.jpg", "Hon. Omirin at an official event"],
  ["/images/omirin5.jpg", "Hon. Omirin in traditional attire"],
  ["/images/omirin6.jpg", "Hon. Omirin at work in his office"],
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % images.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);
  const move = (step: number) => setActive((value) => (value + step + images.length) % images.length);
  return (
    <section className="hero-full" aria-label="Campaign introduction" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="hero-full-images">{images.map(([src, alt], index) => <Image key={src} className={`hero-full-slide${index === active ? " active" : ""}`} src={src} alt={alt} fill priority={index === 0} sizes="100vw" aria-hidden={index !== active} />)}</div>
      <div className="hero-shade" />
      <div className="hero-center">
        <p className="hero-kicker"><span>★</span> CAMPAIGN FOR IJESA SOUTH</p>
        <h1>Leading with<br /><em>Vision.</em><br />Serving with<br />Honor.</h1>
        <p className="hero-lede">Hon. Sanya Emmanuel Omirin is committed to serving Ijesa South with purpose, integrity, and a clear vision for every community.</p>
        <div className="hero-center-actions"><a href="/connect" className="hero-primary">JOIN THE MOVEMENT <span>→</span></a><a href="/story" className="hero-secondary">MEET SANYA <span>↗</span></a></div>
      </div>
      <div className="hero-bottom"><span>ATAKUNMOSA EAST · ATAKUNMOSA WEST · ILESA EAST · ILESA WEST</span><div className="hero-controls"><button className="slide-arrow" aria-label="Previous photo" onClick={() => move(-1)}>←</button><div className="slide-dots" role="group" aria-label="Choose a campaign photo">{images.map(([src], index) => <button key={src} className="slide-dot" aria-label={`Show photo ${index + 1} of ${images.length}`} aria-current={index === active} onClick={() => setActive(index)} />)}</div><button className="slide-arrow" aria-label="Next photo" onClick={() => move(1)}>→</button></div><span>OSUN STATE · NIGERIA</span></div><div className="hero-progress"><span key={active} /></div>
    </section>
  );
}
