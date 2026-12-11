"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw, X } from "lucide-react";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

const roseColors = ["#c94e72", "#f18caa", "#d39acb", "#f2b49a", "#fff4e7", "#e8c85f", "#e8797b"];
const roseNotes = ["Teri muskaan meri favourite ae.", "You’re my forever favourite.", "For my beautiful Parneet.", "Every flower reminds me of you.", "Smile, meri jaan.", "Tera Simran ♡", "In every garden, I’d still choose you."];
const verses = [
  "ਇਕ ਗੁਲਾਬ ਦੇਣਾ ਤਾਂ ਬਹੁਤ ਸੌਖਾ ਸੀ,",
  "ਪਰ ਤੇਰੇ ਲਈ ਕੁਝ ਖ਼ਾਸ ਕਰਨਾ ਸੀ।",
  "ਸੋਚਿਆ ਪੂਰਾ ਬਾਗ਼ ਹੀ ਬਣਾ ਦੇਵਾਂ,",
  "ਜਿੱਥੇ ਹਰ ਫੁੱਲ ਉੱਤੇ ਤੇਰਾ ਨਾਮ ਹੋਵੇ,",
  "ਤੇ ਹਰ ਖੁਸ਼ਬੂ ਵਿੱਚ ਮੇਰਾ ਪਿਆਰ।"
];

function RoseBloom({ color, className = "" }: { color: string; className?: string }) {
  const id = useId().replace(/:/g, "");
  const petals = Array.from({ length: 9 }, (_, i) => i);
  return <svg className={"botanical-bloom " + className} viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id={id + "-rose"} cx="36%" cy="28%" r="74%"><stop stopColor="#fff7ee" stopOpacity=".9"/><stop offset=".26" stopColor={color}/><stop offset="1" stopColor="#922744"/></radialGradient>
      <linearGradient id={id + "-shade"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" stopOpacity=".65"/><stop offset="1" stopColor={color} stopOpacity=".1"/></linearGradient>
    </defs>
    <g fill={`url(#${id}-rose)`} stroke="#a33a59" strokeOpacity=".3" strokeWidth=".9">
      {petals.slice(0, 6).map(i => <path key={i} transform={`rotate(${i * 60} 50 53)`} d="M50 58 C30 56 24 42 31 25 C37 10 52 13 57 28 C61 41 58 52 50 58Z"/>)}
      {petals.slice(6).map(i => <path key={i} transform={`rotate(${(i - 6) * 120 + 30} 50 53)`} d="M50 58 C35 54 36 38 44 29 C52 20 62 31 61 42 C60 50 56 55 50 58Z"/>)}
      <path d="M50 58 C39 49 42 35 51 30 C61 35 62 47 50 58Z" fill={`url(#${id}-shade)`}/>
    </g>
    <path d="M50 59 C48 70 51 79 50 91 M48 73 C40 65 32 66 30 68 C35 78 42 79 49 77 M51 82 C58 73 66 73 70 75 C66 84 59 87 51 86" fill="#91ad7c" stroke="#688653" strokeWidth="2" strokeLinejoin="round"/>
  </svg>;
}

function RosePlant({ color, index, note, onNote }: { color: string; index: number; note: string; onNote: (note: string) => void }) {
  const left = (index * 37 + 7) % 97;
  const height = 150 + ((index * 29) % 125);
  const size = 35 + ((index * 17) % 31);
  const tilt = (index % 2 ? 1 : -1) * (3 + index % 8);
  const selectable = index % 8 === 1;
  return <button type="button" className={`rose-garden-flower rose-depth-${index % 3}`} style={{ left: `${left}%`, height, width: size, "--tilt": `${tilt}deg` } as React.CSSProperties} aria-label={selectable ? "A little rose message" : undefined} aria-hidden={!selectable} tabIndex={selectable ? 0 : -1} onClick={selectable ? () => onNote(note) : undefined} data-rose-index={index}>
      <svg viewBox="0 0 100 190" aria-hidden="true">
      <g className="rose-stem"><path d="M50 188 C47 147 54 120 50 81" fill="none" stroke="#6e8a5e" strokeWidth="4" strokeLinecap="round"/><path className="rose-leaf" d="M50 147 C34 131 24 134 18 137 C27 151 38 155 51 152 M51 124 C66 108 77 111 82 114 C75 128 64 133 51 130" fill="#9cb483" stroke="#688653" strokeWidth="2" strokeLinejoin="round"/></g>
      <g className="rose-head"><RoseBloom color={color}/></g>
    </svg>
  </button>;
}

function GardenButterfly({ index }: { index: number }) {
  const palettes = [["#f5a9c2", "#d789ab"], ["#b4a5eb", "#8fb9df"], ["#f5d27b", "#f5a6bd"], ["#a8d3dd", "#c5a8e5"]];
  const colors = palettes[index % palettes.length];
  return <svg className={`garden-butterfly garden-butterfly-${index}`} viewBox="0 0 80 70" aria-hidden="true">
    <g className="butterfly-wing garden-wing-left"><path d="M39 36 C23 5 4 13 12 34 C17 47 30 48 39 39 C29 47 25 60 35 62 C42 61 43 48 41 38Z" fill={colors[0]} fillOpacity=".88" stroke="#9a718d" strokeWidth="1.2"/><circle cx="20" cy="29" r="3" fill="#fff" fillOpacity=".75"/></g>
    <g className="butterfly-wing garden-wing-right"><path d="M41 36 C57 5 76 13 68 34 C63 47 50 48 41 39 C51 47 55 60 45 62 C38 61 37 48 39 38Z" fill={colors[1]} fillOpacity=".88" stroke="#9a718d" strokeWidth="1.2"/><circle cx="60" cy="29" r="3" fill="#fff" fillOpacity=".75"/></g>
    <path d="M40 34 C38 25 33 21 29 19 M40 34 C42 25 47 21 51 19 M40 33 L40 54" fill="none" stroke="#76596f" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
}

function Petal({ index }: { index: number }) {
  return <svg className="falling-rose-petal" viewBox="0 0 38 50" aria-hidden="true" style={{ left: `${(index * 43 + 11) % 100}%` }}><path d="M19 2 C34 13 36 29 19 47 C2 29 4 13 19 2Z" fill={roseColors[index % roseColors.length]} opacity=".72"/></svg>;
}

function heartPoint(index: number, count: number) {
  const t = Math.PI * 2 * index / count;
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: x * 10.2, y: -y * 9.2 };
}

export default function ThousandRoses() {
  const root = useRef<HTMLElement>(null);
  const centerBloom = useRef<HTMLDivElement>(null);
  const heart = useRef<HTMLDivElement>(null);
  const petalLayer = useRef<HTMLDivElement>(null);
  const masterTimeline = useRef<gsap.core.Timeline | null>(null);
  const ambientTweens = useRef<gsap.core.Animation[]>([]);
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "blooming" | "heart" | "poem" | "bouquet">("idle");
  const [note, setNote] = useState<string | null>(null);
  const roseCount = 76;
  const heartCount = 52;

  const replay = useCallback(() => {
    masterTimeline.current?.kill();
    gsap.killTweensOf(".rose-garden-flower, .heart-rose, .falling-rose-petal, .rose-burst-petal, .garden-butterfly");
    setNote(null);
    setPhase("idle");
  }, []);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    ambientTweens.current = [];
    const ctx = gsap.context(() => {
      const roses = gsap.utils.toArray<HTMLElement>(".rose-garden-flower").filter(el => getComputedStyle(el).display !== "none");
      const trigger = ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onToggle: self => {
        masterTimeline.current?.paused(!self.isActive);
        ambientTweens.current.forEach(animation => animation.paused(!self.isActive));
      } });
      const pointer = (event: PointerEvent) => {
        const near = roses.find(el => { const r = el.getBoundingClientRect(); return Math.hypot(event.clientX - (r.left + r.width / 2), event.clientY - (r.top + r.height / 2)) < 92; });
        if (near) gsap.to(near, { rotate: event.clientX < near.getBoundingClientRect().left ? 8 : -8, duration: .5, ease: "sine.out", overwrite: "auto" });
      };
      section.addEventListener("pointermove", pointer, { passive: true });
      const sway = gsap.to(roses, { rotate: index => (index % 2 ? 3 : -3), transformOrigin: "50% 100%", duration: 2.2, stagger: .035, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true });
      const triggerSway = ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onToggle: self => self.isActive && phase !== "idle" ? sway.play() : sway.pause() });
      if (phase !== "idle") sway.play();
      return () => { section.removeEventListener("pointermove", pointer); trigger.kill(); triggerSway.kill(); sway.kill(); };
    }, section);
    return () => { ambientTweens.current = []; ctx.revert(); masterTimeline.current?.kill(); };
  }, [phase, reducedMotion]);

  useEffect(() => {
    const section = root.current;
    if (!section || phase !== "blooming" || reducedMotion) return;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete: () => setPhase("heart") });
      masterTimeline.current = timeline;
      const field = section.querySelector<HTMLElement>(".rose-garden-field");
      const visibleRoses = gsap.utils.toArray<HTMLElement>(".rose-garden-flower").filter(el => getComputedStyle(el).display !== "none");
      timeline.to(".rose-center-bloom", { scale: 1.24, duration: .75, ease: "back.out(2)" }, 0)
        .to(".rose-center-petal", { scale: 1, rotate: index => (index % 2 ? 13 : -13), duration: .85, stagger: .11, ease: "back.out(1.8)" }, 0)
        .to(field, { opacity: 1, duration: 1.1, ease: "sine.out" }, .45)
        .fromTo(".rose-garden-glow", { opacity: 0 }, { opacity: 1, duration: 1.1 }, .4)
        .to(visibleRoses.map(el => el.querySelector(".rose-stem")), { scaleY: 1, opacity: 1, duration: .9, stagger: { each: .025, from: "random" }, ease: "power2.out" }, .85)
        .to(visibleRoses.map(el => el.querySelector(".rose-leaf")), { scale: 1, opacity: 1, duration: .45, stagger: { each: .02, from: "random" }, ease: "back.out(2)" }, "-=.55")
        .to(visibleRoses.map(el => el.querySelector(".rose-head")), { scale: .75, opacity: 1, duration: .65, stagger: { each: .018, from: "random" }, ease: "back.out(1.6)" }, "-=.2")
        .to(".garden-butterfly", { opacity: 1, duration: .55, stagger: .12 }, "-=.6")
        .to(".falling-rose-petal", { opacity: .8, duration: .5, stagger: .015 }, "-=.25")
        .to(".rose-center-bloom", { scale: .98, duration: .9, ease: "sine.inOut" }, "+=.7");
      gsap.utils.toArray<HTMLElement>(".rose-burst-petal").forEach((petal, i, petals) => {
        const angle = Math.PI * 2 * i / petals.length;
        const distance = 100 + (i % 4) * 35;
        const path = [{ x: 0, y: 0 }, { x: Math.cos(angle) * distance * .6, y: Math.sin(angle) * distance * .6 - 25 }, { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance }];
        timeline.fromTo(petal, { x: 0, y: 0, scale: .1, opacity: 0 }, { motionPath: { path, curviness: 1.1, autoRotate: true }, scale: .85, opacity: .9, duration: 1.15, ease: "power2.out" }, 1.25 + i * .012)
          .to(petal, { opacity: 0, duration: .42 }, 2.05 + i * .012);
      });
      const petals = gsap.utils.toArray<HTMLElement>(".falling-rose-petal");
      petals.forEach((petal, i) => {
        const x = (i * 61 + 17) % 420 - 210;
        ambientTweens.current.push(gsap.to(petal, { motionPath: { path: [{ x: 0, y: -180 }, { x: x * .55, y: 130 }, { x, y: 620 }], curviness: 1.15 }, rotation: (i % 2 ? 300 : -260), duration: 8 + (i % 9) * .8, delay: (i * .47) % 8, repeat: -1, ease: "none" }));
      });
      gsap.utils.toArray<HTMLElement>(".garden-butterfly").forEach((butterfly, i) => {
        ambientTweens.current.push(gsap.to(butterfly, { motionPath: { path: [{ x: 0, y: 20 + i * 13 }, { x: 130 + i * 23, y: -38 }, { x: 280 - i * 14, y: 85 }, { x: 480, y: -55 }], curviness: 1.5 }, duration: 11 + i * 2, repeat: -1, yoyo: true, delay: i * .8, ease: "sine.inOut" }));
      });
    }, section);
    return () => { ctx.revert(); masterTimeline.current?.kill(); };
  }, [phase, reducedMotion]);

  useEffect(() => {
    const section = root.current;
    if (!section || phase !== "heart" || reducedMotion) return;
    const blooms = gsap.utils.toArray<HTMLElement>(".heart-rose");
    const timeline = gsap.timeline({ onComplete: () => setPhase("poem") });
    masterTimeline.current = timeline;
    blooms.forEach((rose, i) => {
      const index = Number(rose.dataset.heartIndex);
      const point = heartPoint(index, heartCount);
      const fromX = ((i * 53 + 11) % 620) - 310;
      const fromY = 240 + (i % 7) * 18;
      gsap.set(rose, { x: fromX, y: fromY, scale: .05, opacity: 0, rotation: (i % 2 ? -34 : 34) });
      timeline.to(rose, { x: point.x, y: point.y, scale: .72 + (i % 3) * .08, rotation: 0, opacity: 1, duration: 1.25, ease: "power2.inOut" }, i * .025);
    });
    timeline.fromTo(".heart-name", { opacity: 0, scale: .85, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: .75 }, "-=.5");
    timeline.to({}, { duration: .9 });
    return () => { timeline.kill(); };
  }, [phase, reducedMotion]);

  useEffect(() => {
    const section = root.current;
    if (!section || phase !== "poem" || reducedMotion) return;
    const ctx = gsap.context(() => {
      ambientTweens.current.push(gsap.to(".floral-heart", { scale: 1.025, transformOrigin: "50% 42%", duration: 2.8, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.utils.toArray<HTMLElement>(".garden-butterfly").forEach((butterfly, i) => ambientTweens.current.push(gsap.to(butterfly, { motionPath: { path: [{x:0,y:25+i*12},{x:140+i*20,y:-35},{x:280-i*12,y:85},{x:470,y:-55}], curviness:1.4 }, duration: 12+i*2, repeat:-1, yoyo:true, ease:"sine.inOut" })));
      gsap.utils.toArray<HTMLElement>(".falling-rose-petal").forEach((petal, i) => ambientTweens.current.push(gsap.to(petal, { motionPath: { path:[{x:0,y:-180},{x:(i*61+17)%380-190,y:500}], curviness:1.2 }, rotation:i%2?300:-260, duration:9+(i%8), delay:(i*.43)%7, repeat:-1, ease:"none" })));
      gsap.fromTo(".garden-verse-line", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .65, stagger: .6, ease: "power2.out", scrollTrigger: { trigger: ".garden-shayari", start: "top 82%" } });
    }, section);
    return () => ctx.revert();
  }, [phase, reducedMotion]);

  const revealFinal = () => {
    gsap.utils.toArray<HTMLElement>(".heart-rose").forEach((rose, index) => {
      const point = heartPoint(index, heartCount);
      gsap.set(rose, { x: point.x, y: point.y, scale: .8, opacity: 1 });
    });
    gsap.set(".heart-name", { opacity: 1 });
  };
  const start = () => { if (reducedMotion) { revealFinal(); setPhase("poem"); } else setPhase("blooming"); };
  const skip = () => { masterTimeline.current?.kill(); revealFinal(); setPhase("poem"); };
  const collect = () => {
    if (reducedMotion) { setPhase("bouquet"); return; }
    const bouquet = root.current?.querySelector<HTMLElement>(".rose-bouquet");
    if (!bouquet) return;
    const tl = gsap.timeline({ onComplete: () => setPhase("bouquet") });
    masterTimeline.current = tl;
    tl.to(".heart-rose", { x: 0, y: index => 100 + index % 8 * 3, scale: .48, duration: .9, stagger: .012, ease: "power2.in" })
      .fromTo(bouquet, { opacity: 0, scale: .65, y: 35 }, { opacity: 1, scale: 1, y: 0, duration: 1, ease: "back.out(1.5)" }, "-=.1")
      .fromTo(".bouquet-tag", { rotation: -22, opacity: 0, y: -10 }, { rotation: 3, opacity: 1, y: 0, duration: .7, transformOrigin: "top center", ease: "back.out(2)" }, "-=.45");
  };

  return <section ref={root} id="rose-garden" className={`thousand-roses-section ${phase !== "idle" ? "rose-awake" : ""} ${phase === "heart" || phase === "poem" || phase === "bouquet" ? "rose-garden-grown rose-heart-visible" : ""} ${phase === "bouquet" ? "rose-bouquet-visible" : ""}`}>
    <div className="rose-sunlight" aria-hidden="true"/><div className="rose-garden-glow" aria-hidden="true"/>
    <div className="rose-edge-botanical botanical-left" aria-hidden="true"><svg viewBox="0 0 180 260"><path d="M22 255 C65 180 48 95 115 10" fill="none" stroke="#718a64" strokeWidth="4" strokeLinecap="round"/><path d="M52 193 C13 183 5 153 12 143 C42 151 57 169 52 193 M78 119 C111 111 136 84 131 68 C98 77 82 96 78 119 M97 72 C72 61 69 38 76 30 C99 42 106 55 97 72" fill="#a5bf92" stroke="#718a64" strokeWidth="3" strokeLinejoin="round"/><path d="M128 46 C108 27 125 7 140 14 C156 22 146 42 128 46 M29 228 C13 208 28 191 42 199 C53 208 44 225 29 228" fill="#ef9ab3" stroke="#d87998" strokeWidth="2"/></svg></div>
    <header className="rose-garden-heading"><span className="rose-eyebrow">A flower that never fades</span><h2>For you, Parneet.</h2><motion.p key={phase === "idle" ? "idle" : "awake"} className="rose-subheading" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>{phase === "idle" ? "If one rose isn’t enough…" : "I’d grow an entire garden for you."}</motion.p></header>
    <div className="rose-scene">
      <div ref={centerBloom} className={`rose-center-bloom ${phase === "blooming" ? "is-unfolding" : ""}`} aria-hidden="true">
        <svg viewBox="0 0 300 420"><defs><linearGradient id="rose-stem-main" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a8c28f"/><stop offset="1" stopColor="#53764f"/></linearGradient><radialGradient id="hero-rose" cx="38%" cy="25%"><stop stopColor="#f8b1c5"/><stop offset=".54" stopColor="#cf426b"/><stop offset="1" stopColor="#8f2346"/></radialGradient></defs>
          <path className="hero-stem" d="M150 398 C141 320 166 266 149 178" fill="none" stroke="url(#rose-stem-main)" strokeWidth="12" strokeLinecap="round"/><path className="hero-leaf" d="M151 300 C101 251 61 258 52 275 C80 319 119 324 151 307 M151 251 C202 205 242 215 252 234 C219 267 183 270 150 259" fill="#8ea87b" stroke="#65835e" strokeWidth="4"/>
          <g className="hero-petals" fill="url(#hero-rose)" stroke="#aa3759" strokeWidth="2">{Array.from({length:9},(_,i)=><g key={i} transform={`rotate(${i*40} 150 155)`}><path className="rose-center-petal" d="M150 165 C111 162 91 135 105 99 C117 70 148 76 158 103 C171 130 165 153 150 165Z"/></g>)}<path d="M150 164 C126 149 131 118 152 108 C175 119 173 147 150 164Z" fill="#ee8ca9"/></g>
        </svg>
      </div>
      <div className="rose-petal-burst" aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} className="rose-burst-petal"/>)}</div>
      <div className="rose-garden-field">{Array.from({length:roseCount},(_,i)=><RosePlant key={i} index={i} color={roseColors[(i*3+Math.floor(i/5))%roseColors.length]} note={roseNotes[i%roseNotes.length]} onNote={setNote}/>)}</div>
      <div ref={petalLayer} className="rose-petal-rain" aria-hidden="true">{Array.from({length:40},(_,i)=><Petal key={i} index={i}/>)}</div>
      <div ref={heart} className="floral-heart" aria-hidden="true">{Array.from({length:heartCount},(_,i)=><div key={i} className="heart-rose" data-heart-index={i}><RoseBloom color={roseColors[(i*5+Math.floor(i/7))%roseColors.length]}/></div>)}<div className="heart-name">Parneet<br/><small>With love, Simran.</small></div></div>
      <div className="rose-butterfly-cloud" aria-hidden="true">{Array.from({length:5},(_,i)=><GardenButterfly key={i} index={i}/>)}</div>
      <div className="rose-sparkles" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{left:`${(i*41+13)%100}%`,top:`${(i*59+8)%85}%`,animationDelay:`${i%7*.4}s`}}/>)}</div>
      <AnimatePresence>{phase === "idle" && <motion.div className="rose-first-caption" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><p>A single rose, waiting to bloom.</p></motion.div>}</AnimatePresence>
      <AnimatePresence>{phase === "bouquet" && <motion.div className="rose-bouquet" initial={{opacity:0}} animate={{opacity:1}}><div className="bouquet-flowers">{Array.from({length:13},(_,i)=><span key={i} style={{left:`${15+(i*23)%75}%`,top:`${(i*19)%43}%`,transform:`rotate(${i%2?8:-8}deg)`}}><RoseBloom color={roseColors[i%roseColors.length]}/></span>)}</div><svg className="bouquet-wrap" viewBox="0 0 310 230" aria-hidden="true"><path d="M55 20 Q155 60 255 20 L210 215 Q155 246 100 215Z" fill="#f1d7e7" stroke="#ce9ab5" strokeWidth="3"/><path d="M72 36 Q155 70 238 36 M88 80 Q155 105 222 80" fill="none" stroke="#fff9" strokeWidth="5"/><path d="M125 181 Q154 147 185 181 Q154 215 125 181Z" fill="#c94e72"/><path d="M154 181 C134 158 119 171 139 191 M155 181 C175 158 192 171 171 191" fill="none" stroke="#a82f52" strokeWidth="7" strokeLinecap="round"/></svg><motion.div className="bouquet-tag"><Image src="/api/media/rose-portrait" width={72} height={76} alt="Parneet’s portrait" unoptimized/>To: Parneet<br/>From: Simran<br/><small>Just because you’re special.</small></motion.div></motion.div>}</AnimatePresence>
    </div>
      <AnimatePresence>{phase === "poem" && <motion.div className="garden-shayari" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.8}}><h3>A thousand roses. One favourite person.</h3><div lang="pa">{verses.map(line=><p key={line} className="garden-verse-line" style={{opacity:reducedMotion?1:0}}>{line}</p>)}</div><p className="poem-signature">— Tera Simran ♡</p><div className="smaller-shayari"><p lang="pa">ਫੁੱਲ ਤਾਂ ਇਕ ਦਿਨ ਮੁਰਝਾ ਜਾਂਦੇ ਨੇ,<br/>ਪਰ ਤੇਰੇ ਲਈ ਇਹ ਫੁੱਲ ਮੈਂ ਕੋਡ ਨਾਲ ਬਣਾਏ ਨੇ,<br/>ਤਾਂ ਜੋ ਇਹ ਕਦੇ ਮੁਰਝਾ ਨਾ ਸਕਣ।</p></div></motion.div>}</AnimatePresence>
    <div className="rose-garden-actions">
      {phase === "idle" && <motion.button className="bloom-surprise-button" whileHover={reducedMotion?undefined:{scale:1.035}} whileTap={reducedMotion?undefined:{scale:.96}} onClick={start}><RoseBloom color="#c94e72"/> Click for a little surprise ♡</motion.button>}
      {(phase === "blooming" || phase === "heart") && <button className="rose-skip" onClick={skip}>Skip animation</button>}
      {(phase === "poem" || phase === "bouquet") && <><button className="collect-roses" onClick={phase === "bouquet" ? replay : collect}>{phase === "bouquet" ? "Make the garden bloom again" : "Collect your roses ♡"}{phase === "bouquet" && <RotateCcw size={15}/>}</button>{phase === "poem" && <button className="rose-replay" onClick={replay}><RotateCcw size={13}/> Make the garden bloom again</button>}</>}
    </div>
    {phase === "bouquet" && <p className="rose-final-note">Not because it’s a special day. Just because you’re special to me.</p>}
    <AnimatePresence>{note && <motion.div className="rose-message-note" initial={{opacity:0,y:20,rotate:-4}} animate={{opacity:1,y:0,rotate:1}} exit={{opacity:0,y:-8}}><p>{note}</p><span>— Simran ♡</span><button aria-label="Close rose note" onClick={()=>setNote(null)}><X size={14}/></button></motion.div>}</AnimatePresence>
  </section>;
}
