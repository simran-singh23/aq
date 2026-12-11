"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play, X } from "lucide-react";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

const notes = [
  { title: "Your Smile", color: "pink", icon: "flower", message: "Parneet, teri muskaan vich pata nahi ki jaadu ae. Din bhaavein jinna marzi thakaan wala hove, teri ik smile sab kujh sohna bana dindi ae.", sign: "Simran ♡" },
  { title: "Your Voice", color: "lavender", icon: "music", message: "Teri awaaz meri favourite melody ae. Kujh gallan da matlab zaroori nahi hunda, bas tera bolde rehna hi changa lagda ae.", sign: "Tera Simran" },
  { title: "Your Eyes", color: "blue", icon: "stars", message: "Teriyaan akhan vich kujh edan di gall ae, jivein duniya da saara sukoon ikko thaan sambhaal ke rakheya hove.", sign: "Simran" },
  { title: "Your Laugh", color: "yellow", icon: "sun", message: "Tera hassna mere din da favourite moment ae. Rabb kare tere chehre di eh hansi hamesha edan hi bani rahe.", sign: "Simran ♡" },
  { title: "Your Heart", color: "mint", icon: "flower", message: "Teri khoobsurti sirf tere chehre vich nahi, tere dil vich vi ae. Tera apna jeha andaaz hi tenu mere layi ena khaas banaunda ae.", sign: "With love, Simran" },
  { title: "Your Presence", color: "peach", icon: "butterfly", message: "Tera hona hi kaafi ae. Kade gallan na vi hon, fer vi tera khayal mere din nu thoda hor sohna bana dinda ae.", sign: "Tera Simran" },
  { title: "Simply You", color: "rainbow", icon: "heart", message: "Mainu tere baare sirf ik gall nahi pasand, Parneet. Mainu tu pasand ae — tera hassna, tera bolna, tera andaaz, teriyan chhotiyan-chhotiyan gallan. Bas tu, bilkul jivein tu ae.", sign: "Forever yours, Simran ♡" },
];
const secrets = ["You're my favourite person.", "Smile, meri jaan.", "Simran thinks you're beautiful.", "You're someone's favourite thought.", "Parneet, never forget how special you are."];
const progressEvent = "parneet-love-note-progress";
const emptyProgress: number[] = [];
let progressSnapshot: number[] | null = null;
function readProgress() {
  if (typeof window === "undefined") return emptyProgress;
  if (progressSnapshot) return progressSnapshot;
  try {
    const stored: unknown = JSON.parse(localStorage.getItem("parneet-love-note-progress") || "[]");
    progressSnapshot = Array.isArray(stored) ? stored.filter((id): id is number => Number.isInteger(id) && id >= 0 && id < notes.length) : emptyProgress;
  } catch { progressSnapshot = emptyProgress; }
  return progressSnapshot;
}
function subscribeProgress(onChange: () => void) {
  const update = () => { progressSnapshot = null; onChange(); };
  window.addEventListener(progressEvent, update);
  window.addEventListener("storage", update);
  return () => { window.removeEventListener(progressEvent, update); window.removeEventListener("storage", update); };
}
const palette = [
  ["#f49bb8", "#d9b7f4"], ["#a78ce0", "#c2b6ed"], ["#8bc7e7", "#bdabeb"], ["#f1c96c", "#f4aab9"],
  ["#90c6a1", "#c1dfaa"], ["#f0ac8b", "#c5a0ec"], ["#ed9dbd", "#a99ae4"],
];

function ButterflySvg({ colors, className = "" }: { colors: string[]; className?: string }) {
  const gradientId = useId().replace(/:/g, "");
  return <svg className={"butterfly-svg " + className} viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id={gradientId+"-a"} x1="0" y1="0" x2="1" y2="1"><stop stopColor={colors[0]}/><stop offset="1" stopColor={colors[1]}/></linearGradient><linearGradient id={gradientId+"-b"} x1="1" y1="0" x2="0" y2="1"><stop stopColor={colors[1]}/><stop offset="1" stopColor={colors[0]}/></linearGradient></defs>
    <g className="butterfly-wing wing-left"><path d="M49 48 C38 24 12 9 8 25 C5 38 18 54 42 57 C23 60 17 75 27 83 C38 90 47 70 50 55Z" fill={`url(#${gradientId}-a)`} fillOpacity=".87" stroke={colors[0]} strokeWidth="1.8"/><path d="M42 48 C28 35 17 28 13 27 M40 57 C30 65 25 72 27 79" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1.1"/><circle cx="22" cy="34" r="3" fill="#fff" fillOpacity=".62"/><circle cx="32" cy="72" r="2.2" fill="#fff" fillOpacity=".62"/></g>
    <g className="butterfly-wing wing-right"><path d="M51 48 C62 24 88 9 92 25 C95 38 82 54 58 57 C77 60 83 75 73 83 C62 90 53 70 50 55Z" fill={`url(#${gradientId}-b)`} fillOpacity=".87" stroke={colors[1]} strokeWidth="1.8"/><path d="M58 48 C72 35 83 28 87 27 M60 57 C70 65 75 72 73 79" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1.1"/><circle cx="78" cy="34" r="3" fill="#fff" fillOpacity=".62"/><circle cx="68" cy="72" r="2.2" fill="#fff" fillOpacity=".62"/></g>
    <path d="M50 39 C47 27 40 23 36 21 M50 39 C53 27 60 23 64 21" fill="none" stroke="#72506e" strokeWidth="1.4" strokeLinecap="round"/><ellipse cx="50" cy="55" rx="2.5" ry="15" fill="#72506e"/><circle cx="50" cy="39" r="3.2" fill="#72506e"/>
  </svg>;
}

function NoteIcon({ kind, color }: { kind: string; color: string }) {
  if (kind === "butterfly") return <ButterflySvg colors={color === "peach" ? palette[5] : palette[0]} className="note-butterfly-icon"/>;
  const paths: Record<string, string> = { flower: "M20 3 C23 11 29 11 36 9 C32 17 35 21 42 25 C33 27 31 33 32 41 C25 36 20 38 14 44 C14 34 9 31 3 29 C11 24 11 19 8 12 C15 15 19 11 20 3Z", stars: "M21 2 L25 17 L40 21 L25 25 L21 40 L17 25 L2 21 L17 17Z", sun: "M20 2 V8 M20 32 V38 M2 20 H8 M32 20 H38 M7 7 L11 11 M29 29 L33 33 M33 7 L29 11 M11 29 L7 33" };
  return <svg className="note-icon" viewBox="0 0 42 42" aria-hidden="true"><path d={paths[kind] ?? paths.flower} fill={kind === "flower" ? color : "none"} stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>{kind === "music" && <text x="5" y="31" fontSize="28" fill={color}>♫</text>}</svg>;
}

function FlowerGarden() {
  return <div className="garden-flora" aria-hidden="true">
    <svg className="garden-daisy daisy-left" viewBox="0 0 100 110"><path d="M50 56 C45 75 47 91 37 108 M48 84 C34 72 26 75 24 81 C35 91 44 90 48 84" fill="none" stroke="#7eaa82" strokeWidth="3"/>{Array.from({ length: 8 }, (_,i)=><ellipse key={i} cx="50" cy="30" rx="7" ry="17" fill="#fff" transform={"rotate("+(i*45)+" 50 50)"}/>)}<circle cx="50" cy="50" r="11" fill="#f0c956"/></svg>
    <svg className="garden-daisy daisy-right" viewBox="0 0 100 110"><path d="M50 56 C53 76 55 92 65 108 M53 85 C65 74 75 76 78 83 C67 91 57 91 53 85" fill="none" stroke="#7eaa82" strokeWidth="3"/>{Array.from({ length: 8 }, (_,i)=><ellipse key={i} cx="50" cy="30" rx="7" ry="17" fill="#f3d9eb" transform={"rotate("+(i*45)+" 50 50)"}/>)}<circle cx="50" cy="50" r="11" fill="#eebf63"/></svg>
  </div>;
}

export default function ButterflyGarden() {
  const root = useRef<HTMLElement>(null);
  const flightLayer = useRef<HTMLDivElement>(null);
  const noteLayer = useRef<HTMLDivElement>(null);
  const opened = useSyncExternalStore(subscribeProgress, readProgress, () => emptyProgress);
  const [active, setActive] = useState<number | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [reducedToggle, setReducedToggle] = useState(false);
  const prefersReduced = useReducedMotion();

  const openNote = useCallback((id: number) => {
    setActive(id);
    setSecret(null);
    const next = opened.includes(id) ? opened : [...opened, id].sort((a,b)=>a-b);
    progressSnapshot = next;
    try { localStorage.setItem("parneet-love-note-progress", JSON.stringify(next)); } catch { /* private browsing */ }
    window.dispatchEvent(new Event(progressEvent));
    if (next.length === notes.length) setCelebrating(true);
  }, [opened]);

  useEffect(() => {
    const section = root.current;
    const layer = flightLayer.current;
    if (!section || !layer || prefersReduced || reducedToggle) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add({
        desktop: "(min-width: 1000px)",
        tablet: "(min-width: 600px) and (max-width: 999px)",
        mobile: "(max-width: 599px)",
      }, (context) => {
        const conditions = context.conditions as { desktop: boolean; tablet: boolean; mobile: boolean };
        const count = conditions.desktop ? 32 : conditions.tablet ? 19 : 12;
        const butterflies = Array.from(layer.querySelectorAll<HTMLElement>(".flying-butterfly")).slice(0, count);
        const rect = section.getBoundingClientRect();
        const width = Math.max(rect.width, window.innerWidth);
        const height = Math.max(section.scrollHeight, 800);
        const timelines: gsap.core.Timeline[] = [];

        butterflies.forEach((node, i) => {
          const direction = i % 2 ? -1 : 1;
          const lane = (i * 67 + 13) % Math.max(180, height - 160);
          const startX = direction > 0 ? -80 - (i % 5) * 36 : width + 80 + (i % 5) * 36;
          const endX = direction > 0 ? width + 90 : -90;
          const y1 = lane;
          const y2 = (lane + (i % 2 ? -155 : 175) + height) % height;
          const points = [
            { x: startX, y: y1 },
            { x: width * (direction > 0 ? .26 : .74), y: (y1 + (i % 3 - 1) * 72 + height) % height },
            { x: width * (direction > 0 ? .63 : .37), y: y2 },
            { x: endX, y: (y2 + (i % 2 ? 82 : -92) + height) % height },
          ];
          gsap.set(node, { x: startX, y: y1, opacity: 0, scale: .58 + (i % 5) * .12, filter: i % 4 === 0 ? "blur(1.2px)" : "blur(0px)" });
          const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 + (i % 6) * .8, delay: (i * 1.17) % 14, onRepeat: () => gsap.set(node, { x: startX, y: y1, opacity: 0 }) });
          tl.to(node, { opacity: .82, duration: .7, ease: "sine.out" })
            .to(node, { motionPath: { path: points, curviness: 1.45, autoRotate: true, start: 0, end: 1 }, duration: 12 + (i % 8) * 2.3, ease: "none" }, "<")
            .to(node, { opacity: 0, duration: .9, ease: "sine.in" }, "-=.8");
          timelines.push(tl);
        });

        const reveal = gsap.fromTo(section.querySelectorAll(".garden-heading, .pastel-note, .collection-progress, .garden-poetry"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .75, stagger: .08, ease: "power2.out", paused: true });
        const trigger = ScrollTrigger.create({ trigger: section, start: "top 82%", once: true, onEnter: () => reveal.play() });
        const observer = new IntersectionObserver(([entry]) => {
          timelines.forEach((timeline) => entry.isIntersecting && document.visibilityState === "visible" && !paused ? timeline.play() : timeline.pause());
        }, { threshold: .05 });
        observer.observe(section);
        const visibility = () => timelines.forEach((timeline) => document.visibilityState === "visible" && !paused && section.getBoundingClientRect().bottom > 0 && section.getBoundingClientRect().top < window.innerHeight ? timeline.play() : timeline.pause());
        document.addEventListener("visibilitychange", visibility);

        const butterfliesNearNote = (note: HTMLElement, entering: boolean) => {
          const box = note.getBoundingClientRect();
          const sectionBox = section.getBoundingClientRect();
          const targetX = box.left - sectionBox.left + box.width * .8;
          const targetY = box.top - sectionBox.top + 16;
          const nearest = butterflies.map((el) => ({ el, b: el.getBoundingClientRect() })).sort((a,b) => Math.abs(a.b.left - box.right) - Math.abs(b.b.left - box.right))[0]?.el;
          if (nearest) gsap.to(nearest, { x: entering ? targetX : "+=70", y: entering ? targetY : "-=45", duration: entering ? 1.4 : .75, ease: "sine.inOut", overwrite: "auto" });
        };
        noteLayer.current?.querySelectorAll<HTMLElement>(".pastel-note").forEach((note) => {
          note.addEventListener("mouseenter", () => butterfliesNearNote(note, true));
          note.addEventListener("mouseleave", () => butterfliesNearNote(note, false));
        });

        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", visibility);
          trigger.kill();
          reveal.kill();
          timelines.forEach((timeline) => timeline.kill());
        };
      });
    }, section);

    const pointer = (event: PointerEvent) => {
      if (!section.contains(event.target as Node)) return;
      const candidates = Array.from(layer.querySelectorAll<HTMLElement>(".flying-butterfly")).slice(0, window.innerWidth < 600 ? 12 : window.innerWidth < 1000 ? 19 : 32);
      let closest: HTMLElement | null = null;
      let min = 110;
      candidates.forEach((node) => {
        const r = node.getBoundingClientRect();
        const d = Math.hypot(event.clientX - (r.left + r.width / 2), event.clientY - (r.top + r.height / 2));
        if (d < min) { min = d; closest = node; }
      });
      if (closest) {
        const node = closest as HTMLElement;
        node.classList.add("flap-fast");
        gsap.to(node, { x: "+=" + (event.clientX < window.innerWidth / 2 ? 22 : -22), duration: .45, ease: "sine.out", overwrite: "auto", onComplete: () => node.classList.remove("flap-fast") });
      }
    };
    section.addEventListener("pointermove", pointer, { passive: true });
    return () => { section.removeEventListener("pointermove", pointer); mm.revert(); ctx.revert(); };
  }, [prefersReduced, reducedToggle, paused]);

  function createSecret(event: React.MouseEvent<HTMLDivElement>) {
    const target = (event.target as HTMLElement).closest(".flying-butterfly");
    if (!target) return;
    const message = secrets[Math.floor(Math.random() * secrets.length)];
    setSecret(message);
    target.classList.add("flap-fast");
    window.setTimeout(() => target.classList.remove("flap-fast"), 1000);
  }

  function flyHeart() {
    setCelebrating((value) => !value);
  }

  return <section ref={root} id="little-things" className="butterfly-garden" onClick={createSecret}>
    <div className="garden-pastel-light" aria-hidden="true"/><FlowerGarden/>
    <div ref={flightLayer} className="butterfly-flight-layer" onClick={createSecret} aria-label="Animated butterflies">
      {Array.from({ length: 32 }, (_, i) => <div className={"flying-butterfly depth-" + (i % 3)} data-flight-index={i} key={i} role={i % 4 === 0 ? "button" : undefined} tabIndex={i % 4 === 0 ? 0 : undefined} aria-label={i % 4 === 0 ? "A little butterfly secret" : undefined} onKeyDown={i % 4 === 0 ? (event) => { if(event.key === "Enter" || event.key === " ") { event.preventDefault(); setSecret(secrets[i % secrets.length]); } } : undefined}><div className="butterfly-nudge"><ButterflySvg colors={palette[i % palette.length]}/></div></div>)}
    </div>
    <header className="garden-heading"><span className="garden-eyebrow">Seven little reasons · by Simran</span><h2>You give me<br/><em>butterflies.</em></h2><p>A little garden of everything I love about you, Parneet.</p><span className="heading-butterfly"><ButterflySvg colors={palette[0]}/></span></header>
    <div className="garden-toolbar"><span className="collected-label">Little moments collected: {opened.length} / 7</span><div className="collection-progress">{notes.map((_,i)=><button key={i} aria-label={"Love note " + (i+1) + (opened.includes(i) ? " opened" : " unopened")} className={opened.includes(i) ? "collected" : ""} onClick={() => openNote(i)}><ButterflySvg colors={opened.includes(i) ? palette[i] : ["#cabfc9","#e2dbe1"]}/></button>)}</div><button className="motion-pause" onClick={() => { setPaused((p)=>!p); setReducedToggle((v)=>!v); }} aria-label={paused ? "Resume butterflies" : "Pause butterflies"}>{paused?<Play size={13}/>:<Pause size={13}/>} <span>{paused?"Resume":"Pause"} flight</span></button></div>
    {secret && <motion.div className="butterfly-secret" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} role="status">{secret}<button aria-label="Dismiss message" onClick={()=>setSecret(null)}>×</button></motion.div>}
    <div ref={noteLayer} className="pastel-notes-grid">
      {notes.map((item,i)=><motion.button layoutId={"pastel-note-"+i} key={i} className={"pastel-note note-"+item.color} onClick={()=>openNote(i)} whileHover={prefersReduced?undefined:{y:-5,rotate:0}} aria-label={"Open note: "+item.title}>
        <span className="note-washi"/><span className="note-index">{String(i+1).padStart(2,"0")} · a little love note</span><NoteIcon kind={item.icon} color={palette[i][0]}/><strong>{item.title}</strong><span className="note-prompt">{opened.includes(i)?"Tap to read again":"Tap for a little reminder"}</span>{i===6&&<span className="rainbow-stamp">♡</span>}
      </motion.button>)}
    </div>
    <p className="garden-quote">In a garden full of flowers, I’d still choose you, Parneet.</p>
    <div className="garden-poetry"><span className="poetry-flower">✿</span><p lang="pa">ਤਿਤਲੀਆਂ ਨੂੰ ਫੁੱਲਾਂ ਨਾਲ ਪਿਆਰ ਹੁੰਦਾ ਏ,<br/>ਤੇ ਮੈਨੂੰ ਤੇਰੀ ਮੁਸਕਾਨ ਨਾਲ।<br/>ਉਹ ਰੰਗ ਲੱਭਦੀਆਂ ਨੇ ਹਰ ਫੁੱਲ ਵਿੱਚ,<br/>ਮੈਂ ਆਪਣੀ ਦੁਨੀਆ ਲੱਭਦਾ ਹਾਂ ਤੇਰੇ ਨਾਲ।</p><small>— Tera Simran ♡</small><span className="poetry-goldline"/></div>
    <AnimatePresence>{active !== null && <motion.div className="garden-note-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}><motion.article layoutId={"pastel-note-"+active} className={"opened-pastel-note note-"+notes[active].color} initial={{rotateY:-12,scale:.9}} animate={{rotateY:0,scale:1}} exit={{rotateY:10,scale:.92}} onClick={(e)=>e.stopPropagation()}><button className="note-close" aria-label="Close note" onClick={()=>setActive(null)}><X size={18}/></button><span className="note-washi"/><span className="note-index">{String(active+1).padStart(2,"0")} · a little love note</span><NoteIcon kind={notes[active].icon} color={palette[active][0]}/><h3>{notes[active].title}</h3><p>{notes[active].message}</p><span className="note-sign">{notes[active].sign}</span><button className="keep-reminder" onClick={()=>setActive(null)}>Keep this little reminder ♡</button></motion.article></motion.div>}</AnimatePresence>
    <AnimatePresence>{celebrating && opened.length === 7 && <motion.div className="garden-celebration" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><button className="celebration-close" aria-label="Close celebration" onClick={()=>setCelebrating(false)}><X/></button><div className="heart-flight">{Array.from({length:18},(_,i)=><span key={i} style={{"--flight-delay":(i*.11)+"s"} as React.CSSProperties}><ButterflySvg colors={palette[i%palette.length]}/></span>)}</div><p>Out of all the beautiful things in this world,<br/>you are still my favourite.</p><span>Forever yours, Simran.</span><button onClick={flyHeart}>Replay our little moment ♡</button></motion.div>}</AnimatePresence>
    {opened.length===7&&!celebrating&&<button className="replay-celebration" onClick={()=>setCelebrating(true)}>See your seven little butterflies again ♡</button>}
  </section>;
}
