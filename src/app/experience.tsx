"use client";
/* eslint react/no-unescaped-entities: "off" */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, Heart, Play, X, Eye, EyeOff, LogOut, Sparkles } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { letters, memories } from "@/lib/memories";
import LivingLoveLetter from "./living-love-letter";
import ButterflyGarden from "./butterfly-garden";
import ThousandRoses from "./thousand-roses";

type Props = { initiallyUnlocked: boolean };
export default function Experience({ initiallyUnlocked }: Props) {
  const [unlocked, setUnlocked] = useState(initiallyUnlocked);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [busy, setBusy] = useState(false);
  const [welcome, setWelcome] = useState(initiallyUnlocked);
  const [index, setIndex] = useState(0);
  const [letter, setLetter] = useState<number | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [surprise, setSurprise] = useState(false);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const reduced = useReducedMotion();
  const current = memories[index];

  const change = useCallback((step: number) => setIndex((currentIndex) => (currentIndex + step + memories.length) % memories.length), []);

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const result = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password, remember: rememberMe }) });
      const body = await result.json();
      if (!result.ok) setError(body.error);
      else { setUnlocked(true); setWelcome(true); setPassword(""); setSuccessMessage("Welcome, Parneet. Your little universe was waiting for you. ♡"); }
    } catch { setError("A quiet moment interrupted us. Please try again."); }
    finally { setBusy(false); }
  }
  async function togglePlayback() {
    try { await audioRef.current?.play(); }
    catch { setError("Tap Play Our Story once more to start our song."); window.setTimeout(() => setError(""), 4000); }
  }

  return <main className="universe" style={{ "--mood": current.mood } as React.CSSProperties}>
    <div className="grain" aria-hidden="true" />
    {!unlocked ? <section className="gate"><div className="stars" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${(i % 9) * -0.7}s` }} />)}</div><motion.div className="gate-panel" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}><span className="eyebrow">A private little universe</span><h1>For Parneet.<br/><em>For Nobody Else.</em></h1><p>Not everything beautiful needs to be shared with the world.<br/>Some things are made for just one person.<br/><span className="signature">— Simran ♡</span></p><form onSubmit={login}><label>Your name<input autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="parneet" /></label><label>Secret word<span className="password-field"><input autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required type={showPass ? "text" : "password"} placeholder="Your little secret"/><button type="button" className="icon-button" aria-label={showPass ? "Hide password" : "Show password"} onClick={() => setShowPass(!showPass)}>{showPass ? <EyeOff/> : <Eye/>}</button></span></label><label className="remember"><input type="checkbox" checked={rememberMe} onChange={(e)=>setRememberMe(e.target.checked)}/> Remember this device</label>{error && <p className="error" role="alert">{error}</p>}<button className="primary-button" disabled={busy}>{busy ? "Opening our universe…" : "Enter My Heart"}</button></form><div className="made">Made with love, by Simran <span>✳</span></div></motion.div></section> : <>
      <header className="topbar"><a className="wordmark" href="#home">us, on repeat<span>♡</span></a><nav><a href="#memories">Memories</a><a href="#little-things">Little things</a><a href="#letters">Open when</a><a href="#letter">A letter</a></nav>{successMessage && !welcome && <div className="success-toast" role="status">{successMessage}<br/><span>Forever yours, Simran.</span></div>}<button className="logout" aria-label="Lock this universe" onClick={async () => { await fetch("/api/logout", { method: "POST" }); setUnlocked(false); setWelcome(false); audioRef.current?.pause(); }}><LogOut size={16}/></button></header>
      <section id="home" className="hero"><div className="hero-image" style={{ backgroundImage: `url(/api/media/${current.id})` }} key={current.id}/><div className="hero-vignette"/><div className="hero-copy"><span className="eyebrow">For one person. For infinite memories.</span><h1>Out of all the stories<br/>in this world,<br/><em>my favourite is you.</em></h1><p>A little place for all the things I never want you to forget.</p><a href="#memories" className="scroll-link">Begin our story <ArrowDown size={15}/></a></div><div className="hero-caption"><span>Somewhere, in all my favourite moments</span><span>{String(index + 1).padStart(2,"0")} / {String(memories.length).padStart(2,"0")}</span></div></section>
      <section className="memory-section section" id="memories"><div className="section-heading"><span className="eyebrow">A soundtrack for us</span><h2>Every song<br/><em>brings me back to you.</em></h2></div><div className="memory-stage" onTouchStart={(e) => setDragStart(e.touches[0].clientX)} onTouchEnd={(e) => {if (dragStart !== null && Math.abs(e.changedTouches[0].clientX - dragStart) > 45) change(e.changedTouches[0].clientX < dragStart ? 1 : -1); setDragStart(null);}}><AnimatePresence><motion.div key={current.id} className="memory-photo" initial={{opacity:0,scale:1.035}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.99}} transition={{duration: reduced ? 0 : 0.8}} style={{backgroundImage:`url(/api/media/${current.id})`}}/><motion.div className="poem" key={`${current.id}-poem`} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.18}}><span className="eyebrow">{current.title}</span><blockquote lang="pa">{current.poem}</blockquote><span className="signature">— {current.signature}</span><p>{current.note}</p></motion.div></AnimatePresence><button className="round-arrow prev" aria-label="Previous memory" onClick={() => change(-1)}><ArrowLeft/></button><button className="round-arrow next" aria-label="Next memory" onClick={() => change(1)}><ArrowRight/></button></div><div className="memory-dots">{memories.map((m,i)=><button key={m.id} aria-label={`Show ${m.title}`} className={i===index?"active":""} onClick={()=>setIndex(i)}/>)}</div><audio ref={audioRef} src="/api/audio/story" preload="none" autoPlay loop aria-label="All I Need, our song"/></section>
      <ButterflyGarden/>
      <section className="sky-section section"><span className="eyebrow">Our little universe</span><h2>Among billions of stars,<br/><em>you are my favourite light.</em></h2><div className="constellation">{Array.from({length:30},(_,i)=><button key={i} aria-label={`A little star ${i+1}`} style={{left:`${(i*47+9)%94}%`,top:`${(i*67+13)%83}%`,animationDelay:`${i%7}s`}} onClick={()=>{setIndex(i%memories.length);document.getElementById("memories")?.scrollIntoView({behavior:"smooth"})}}>✦</button>)}<span className="heart-star">♡</span></div><p className="signature">— Simran</p></section>


      <ThousandRoses/>
      <LivingLoveLetter onOpenPhoto={(id)=>setPhoto(id)}/>

      <footer className="final-ending"><span>Millions of websites exist on the internet.</span><span>But this one has only one favourite visitor.</span><span>Her name is Parneet.</span><span>And its creator will always be Simran.</span><b>∞</b><strong>Parneet × Simran<br/>Us, On Repeat. ∞</strong><small>For one person. For infinite memories. ♡ · Made with love, by Simran</small></footer><button className="surprise-button" aria-label="A secret surprise" onClick={()=>setSurprise(true)}><Heart fill="currentColor"/></button>
      <AnimatePresence>{welcome&&<motion.div className="welcome-curtain" initial={{opacity:1}} exit={{opacity:0}} transition={{duration:1}}><span className="eyebrow">A little note, before you begin</span><div className="welcome-lines">{["Hey Parneet...","Lok apni mohabbat nu lafzan vich likhde ne,","Main apni mohabbat nu code vich likheya ae.","Har animation vich ik ehsaas ae,","Har tasveer vich ik yaad ae,","Te is poori website de pichhe,","Ik Simran ae, jis layi tu bahut khaas ae."].map((line,i)=><motion.p key={line} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*.65}}>{line}</motion.p>)}<motion.p className="welcome-success" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:5}}>Welcome, Parneet. Your little universe was waiting for you. ♡</motion.p><motion.span className="signature" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:5.6}}>Forever yours, Simran.</motion.span></div><button className="primary-button" onClick={()=>{setWelcome(false);void togglePlayback()}}>Play Our Story · All I Need <Play size={14}/></button></motion.div>}</AnimatePresence>
      <AnimatePresence>{(letter!==null||photo||surprise)&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>{setLetter(null);setPhoto(null);setSurprise(false)}}><motion.div className={`modal ${photo?"photo-modal":""}`} initial={{y:20,scale:.97}} animate={{y:0,scale:1}} exit={{y:15,scale:.97}} onClick={e=>e.stopPropagation()}><button className="modal-close" aria-label="Close" onClick={()=>{setLetter(null);setPhoto(null);setSurprise(false)}}><X/></button>{photo&&<div className="preview-photo" style={{backgroundImage:`url(/api/media/${photo})`}}/>}{letter!==null&&<><span className="eyebrow">A letter, just for you</span><h2>{letters[letter][0]}</h2><p>{letters[letter][1]}</p><span className="signature">All my love, Simran ♡</span></>}{surprise&&<><Sparkles className="modal-spark"/><span className="eyebrow">One more thing...</span><h2>A little piece<br/><em>of my heart.</em></h2><p>If you ever wonder how much you mean to me, remember that someone named Simran created an entire little universe just to make you smile.<br/><br/>And if you're smiling right now, then every little effort was worth it.<br/><br/>I love you. ♡</p><button className="primary-button" onClick={()=>setSurprise(false)}>Keep This Moment</button></>}</motion.div></motion.div>}</AnimatePresence>
    </>}
  </main>;
}
