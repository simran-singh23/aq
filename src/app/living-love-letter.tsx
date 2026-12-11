"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { RotateCcw, Heart, Sparkles } from "lucide-react";

type Props = { onOpenPhoto: (id: string) => void };
const snapshots = [
  { id: "memory-03", caption: "My favourite smile", className: "love-polaroid-one" },
  { id: "memory-01", caption: "My little universe", className: "love-polaroid-two" },
  { id: "memory-07", caption: "My favourite person", className: "love-polaroid-three" },
];
const paragraphs = [
  "Kujh gallan hundiyan ne jo lafzan vich dassniyan aukhiyaan hundiyan ne. Shayad ise karke main tere layi eh chhoti jehi duniya bana ditti.",
  "Jadon tu hassdi ae, pata nahi kyun, par meri duniya thodi hor sohni laggan lag paindi ae.",
  "Tere naal gallan karna, teriyan tasveeran vekhna te teri muskaan da khayal auna — eh chhotiyan-chhotiyan gallan mere layi bahut khaas ne.",
  "Main chahunda haan ki jadon vi tera din changa na hove, tu eh website kholein te tenu yaad aave ki tu kise layi bahut special ae.",
  "Main koi shayar nahi, bas ik developer haan. Par tere layi mere code di har line vich ik chhota jeha ehsaas ae.",
  "Lok apni mohabbat nu lafzan vich likhde ne. Main tere layi ik poori duniya bana ditti.",
  "Hamesha khush rahi, meri jaan.",
];

export default function LivingLoveLetter({ onOpenPhoto }: Props) {
  const [opened, setOpened] = useState(false);
  const [kept, setKept] = useState(false);
  const [busy, setBusy] = useState(false);
  const envelope = useRef<HTMLDivElement>(null);
  const flap = useRef<HTMLDivElement>(null);
  const seal = useRef<HTMLButtonElement>(null);
  const letter = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  function playOpen() {
    if (busy) return;
    setBusy(true);
    setKept(false);
    if (reduced) { setOpened(true); setBusy(false); return; }
    gsap.timeline({ onComplete: () => { setOpened(true); setBusy(false); } })
      .to(seal.current, { scale: 1.18, rotate: -12, duration: .22, ease: "power2.out" })
      .to(seal.current, { scale: .35, opacity: 0, duration: .25, ease: "power2.in" }, "+=.08")
      .to(".love-spark", { opacity: 1, scale: 1, stagger: .035, duration: .25, ease: "back.out(2)" }, "<")
      .to(flap.current, { rotateX: -174, zIndex: 1, duration: .72, ease: "power3.inOut", transformOrigin: "top center" }, "-=.05")
      .to(letter.current, { y: -172, scale: 1.08, duration: .72, ease: "power2.out" }, "-=.36")
      .to(envelope.current, { x: -38, rotateY: -7, duration: .52, ease: "power2.inOut" }, "-=.1")
      .to(letter.current, { y: 0, scale: 1, duration: .7, ease: "power3.out" }, "-=.12");
  }
  function foldLetter() {
    if (busy) return;
    setBusy(true);
    if (reduced) { setOpened(false); setKept(true); setBusy(false); return; }
    gsap.timeline({ onComplete: () => { setOpened(false); setKept(true); setBusy(false); } })
      .to(letter.current, { y: 110, scale: .82, rotate: 2, opacity: .65, duration: .45, ease: "power2.in" })
      .to(envelope.current, { x: 0, rotateY: 0, duration: .4, ease: "power2.out" }, "-=.2")
      .to(flap.current, { rotateX: 0, duration: .4, ease: "power2.inOut", transformOrigin: "top center" }, "-=.2")
      .to(seal.current, { scale: 1, opacity: 1, rotate: 0, duration: .24 }, "-=.1");
  }
  function replay() {
    setOpened(false); setKept(false);
    gsap.set([flap.current, letter.current, seal.current, envelope.current], { clearProps: "all" });
    window.setTimeout(playOpen, reduced ? 0 : 80);
  }

  return <section className={"living-letter-section " + (opened ? "is-open" : "")} id="letter">
    <div className="letter-aurora" aria-hidden="true"/>
    <div className="letter-stars" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: ((i * 43 + 7) % 96) + "%", top: ((i * 61 + 11) % 90) + "%", animationDelay: (i % 6) + "s" }}/>)}</div>
    <div className="letter-petals" aria-hidden="true">{["✿", "✧", "✿", "✧", "✿"].map((p, i) => <i key={i}>{p}</i>)}</div>
    <header className="living-letter-heading"><span className="living-eyebrow">A little piece of my heart</span><h2>Some feelings deserve<br/><em>more than words.</em></h2><p>A letter, made just for you.</p></header>
    <div className="living-letter-layout">
      <div className="envelope-side">
        <div className="love-polaroids">{snapshots.map((shot) => <button key={shot.id} type="button" className={"love-polaroid " + shot.className} onClick={() => onOpenPhoto(shot.id)} aria-label={"Open photo: " + shot.caption}><span className="love-polaroid-image" style={{ backgroundImage: "url(/api/media/" + shot.id + ")" }}/><span>{shot.caption}</span></button>)}</div>
        <div ref={envelope} className="living-envelope">
          <div className="envelope-back"/>
          <div ref={letter} className={"letter-sheet " + (opened ? "letter-sheet-open" : "")}>
            <span className="pressed-flower flower-top">✿</span><span className="pressed-flower flower-bottom">✿</span><span className="letter-rose">❀</span>
            <span className="letter-dear">Meri pyaari Parneet,</span>
            {paragraphs.map((text, i) => <motion.p key={text} className="letter-paragraph" initial={false} animate={{ opacity: opened ? 1 : 0, y: opened ? 0 : 10 }} transition={{ duration: .45, delay: opened ? .12 + i * .11 : 0 }}>{text}</motion.p>)}
            <blockquote className="letter-poetry"><span className="poetry-quote">“</span><p lang="pa">ਤੇਰੇ ਲਈ ਕੁਝ ਲਿਖਣ ਬੈਠਾ ਸੀ,<br/>ਲਫ਼ਜ਼ ਥੋੜ੍ਹੇ ਪੈ ਗਏ।<br/>ਫਿਰ ਸੋਚਿਆ ਇਕ ਦੁਨੀਆ ਹੀ ਬਣਾ ਦੇਵਾਂ,<br/>ਜਿੱਥੇ ਹਰ ਕੋਨੇ ਵਿੱਚ ਤੇਰੇ ਲਈ ਪਿਆਰ ਹੋਵੇ।</p><small>— Simran</small><span className="gold-underline"/></blockquote>
            <p className="letter-signoff">With all my love,</p>
            <div className="animated-signature"><svg viewBox="0 0 230 65" role="img" aria-label="Tera Simran"><path d="M8 48 C19 10 24 9 22 43 C25 25 31 28 30 47 C32 32 38 27 38 44 C42 26 46 28 44 49 C46 34 51 32 51 46 C52 29 58 23 58 45 C62 33 66 32 66 47 C73 36 77 30 78 46 C79 33 84 27 87 45 C91 29 96 29 95 48 C100 32 105 28 105 47 C111 32 118 33 116 47 C123 32 127 30 127 46 C133 38 139 32 139 47 C145 31 149 31 149 47 C154 38 161 28 159 48 C165 33 170 32 170 47 C178 34 182 34 182 47 C187 35 194 30 194 48 C201 38 207 38 216 43"/></svg><span>Tera Simran</span><b>♡</b></div>
            <span className="letter-made">Made with code. Written with love.</span>
          </div>
          <div className="envelope-front"><span className="envelope-to">To, Parneet.</span><span className="envelope-from">From, Simran.</span><span className="envelope-flower">❀</span></div>
          <div ref={flap} className="envelope-flap"/>
          <button ref={seal} type="button" className="wax-heart-seal" aria-label="Open the sealed letter" onClick={playOpen}><Heart size={22} fill="currentColor"/></button>
          <span className="love-spark spark-1">✦</span><span className="love-spark spark-2">✧</span><span className="love-spark spark-3">✦</span><span className="love-spark spark-4">✧</span>
        </div>
        {!opened && <button className="open-heart-button" disabled={busy} onClick={playOpen}>{busy ? "Opening..." : "Open My Heart ♡"}</button>}
      </div>
      <AnimatePresence>{opened && <motion.div className="letter-read-hint" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Sparkles size={15}/> Take your time, this one&apos;s yours.</motion.div>}</AnimatePresence>
    </div>
    {opened && <div className="letter-actions"><button onClick={replay} disabled={busy}><RotateCcw size={15}/> Read Again</button><button className="keep-letter" onClick={foldLetter} disabled={busy}><Heart size={15}/> Keep This Letter ♡</button></div>}
    <AnimatePresence>{kept && <motion.p className="letter-kept-message" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>Some letters are kept in drawers. This one belongs in your heart.</motion.p>}</AnimatePresence>
  </section>;
}
