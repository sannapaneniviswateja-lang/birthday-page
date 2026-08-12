import { useEffect, useRef, useState, type ChangeEvent, type ReactNode, type MouseEvent, type TouchEvent } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, Cake, Camera, Gift, Heart, ImageOff,
  Music2, Pause, PartyPopper, Play, Sparkles, Star, X,
} from "lucide-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Route, Router as WouterRouter, Switch, useLocation } from "wouter";

// ─── EDITABLE BIRTHDAY CONFIG ───────────────────────────────────────────────
export type PhotoSlot = { filename: string; caption: string; note: string };
export const birthdayData = {
  sisterName: "Lasya",
  sender: "Your favorite sibling",
  openingLine: "A little pink envelope, filled with the truest things.",
  message: "You have this rare way of making people feel safe to be completely themselves. You notice the quiet things, show up with your whole heart, and somehow make even ordinary Tuesday stories worth retelling.",
  traits: [
    ["Heart", "You love with your sleeves rolled up. It is your superpower."],
    ["Intelligence", "You ask better questions, then turn the answers into something beautiful."],
    ["Confidence", "Not loud for the sake of it — steady, self-possessed, and entirely your own."],
    ["Playful self-love", "You know how to laugh at yourself, celebrate yourself, and keep becoming."],
  ],
  familyNote: "Mom and Dad are so proud of the woman you are. We are, too — not just on your birthday, but in all the small, unphotographed moments.",
  finalMessage: "The best part of growing up beside you is knowing there is still so much joy ahead. I love you, Lasya. Always.",
  photos: [
    { filename: "lasya-memory-01.png", caption: "A smile beneath the mango tree", note: "Lasya, exactly as wonderful as ever" },
    { filename: "lasya-memory-02.png", caption: "A memory worth keeping in black and white", note: "A beautiful day in the archive" },
    { filename: "lasya-memory-03.png", caption: "Your laugh, caught in the wild", note: "The kind of moment we replay" },
    { filename: "lasya-memory-04.png", caption: "Growing into every chapter", note: "A day worth keeping close" },
    { filename: "lasya-memory-05.jpeg", caption: "The people who cheer loudest", note: "Family, together in one frame" },
    { filename: "lasya-memory-06.jpeg", caption: "More chapters, please", note: "A room full of love" },
  ] as PhotoSlot[],
};

const colors = ["#e78da8", "#f3b5c7", "#d86f92", "#f5d0db", "#bf5f82", "#e9a0b6"];
const defaultPhotoSources = birthdayData.photos.map((photo) => `/images/${photo.filename}`);
const finalSurpriseImage = "/images/lasya-final-surprise.png";
const queryClient = new QueryClient();

function CelebrationDust() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">{Array.from({ length: 14 }).map((_, i) => <span key={i} className="absolute h-2 w-2 rounded-full opacity-50" style={{ left: `${(i * 17) % 100}%`, top: `${(i * 29) % 100}%`, backgroundColor: colors[i % colors.length], animation: `floatUp ${4 + i % 4}s ease-in-out ${i / 5}s infinite` }} />)}</div>;
}

function FloatingCelebrations() {
  const items = [
    [Cake, "3%", "0s", "17s", 30], [PartyPopper, "15%", "6s", "19s", 27],
    [Gift, "29%", "2.5s", "21s", 28], [Cake, "44%", "9s", "18s", 34],
    [Sparkles, "60%", "4s", "16s", 25], [PartyPopper, "74%", "11s", "22s", 29],
    [Cake, "88%", "7s", "20s", 31],
  ] as const;
  return <>{items.map(([Icon, left, delay, duration, size]) => <span key={`${left}-${delay}`} className="absolute bottom-[-8%] text-[#cf7390]/30" style={{ left, animation: `riseCelebration ${duration} linear ${delay} infinite` }}><Icon size={size} strokeWidth={1.1} /></span>)}</>;
}

function FloatingBalloons() {
  const balloonConfigs = [
    { left: "8%", delay: "0s", duration: "16s", color: "#e78da8", scale: 1.0, alt: false },
    { left: "22%", delay: "3s", duration: "20s", color: "#f3b5c7", scale: 0.85, alt: true },
    { left: "36%", delay: "1.5s", duration: "18s", color: "#d86f92", scale: 1.1, alt: false },
    { left: "50%", delay: "5s", duration: "22s", color: "#f5d0db", scale: 0.9, alt: true },
    { left: "64%", delay: "2.5s", duration: "17s", color: "#bf5f82", scale: 1.05, alt: false },
    { left: "78%", delay: "4s", duration: "21s", color: "#e9a0b6", scale: 0.8, alt: true },
    { left: "92%", delay: "6s", duration: "19s", color: "#e78da8", scale: 0.95, alt: false },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {balloonConfigs.map((cfg, i) => (
        <span
          key={i}
          className={`surprise-balloon ${cfg.alt ? "surprise-balloon-alt" : ""}`}
          style={{
            left: cfg.left,
            backgroundColor: cfg.color,
            animationDelay: cfg.delay,
            animationDuration: cfg.duration,
            transform: `scale(${cfg.scale})`,
          }}
        />
      ))}
    </div>
  );
}

function CelebrationBackdrop() {
  const decorations = [[Cake, "6%", "9%", 38, "0s"], [PartyPopper, "88%", "13%", 34, "1.2s"], [Gift, "12%", "39%", 30, "2.2s"], [Cake, "91%", "47%", 30, ".8s"], [Sparkles, "5%", "73%", 32, "1.8s"], [PartyPopper, "84%", "81%", 36, "2.8s"], [Gift, "47%", "94%", 28, "1.4s"]] as const;
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
    <div className="absolute -left-28 top-[4%] h-80 w-80 rounded-full bg-[#f8dce5]/55 blur-3xl" />
    <div className="absolute -right-24 top-[24%] h-96 w-96 rounded-full bg-[#f7e6eb]/75 blur-3xl" />
    <div className="absolute left-[28%] top-[58%] h-72 w-72 rounded-full bg-[#fbe8ee]/60 blur-3xl" />
    {decorations.map(([Icon, left, top, size, delay], i) => <span key={`${left}-${top}`} className="absolute text-[#c96284]/25" style={{ left, top, animation: `floatUp ${6 + i % 3}s ease-in-out ${delay} infinite` }}><Icon size={size} strokeWidth={1.15} /></span>)}
    <FloatingCelebrations />
    <FloatingBalloons />
  </div>;
}

function OpeningParticles() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">{Array.from({ length: 34 }).map((_, i) => <span key={i} className="absolute h-3 w-2 rounded-full" style={{ left: `${(i * 31) % 100}%`, top: "52%", backgroundColor: colors[i % colors.length], animation: `drift ${1.2 + i % 6 / 5}s ease-out ${i / 35}s both`, transform: `rotate(${i * 24}deg)` }} />)}</div>;
}

function SurprisePage({ onBack }: { onBack: () => void }) {
  return <section className="fixed inset-0 z-[70] isolate flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#160d12] px-6 py-16 text-center" aria-label="Final birthday surprise">
    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${finalSurpriseImage})`, animation: "finalePhotoReveal 1.8s ease-out both" }} />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,233,241,.18),transparent_34%),linear-gradient(180deg,rgba(35,16,27,.2),rgba(39,14,26,.52)_58%,rgba(16,7,12,.9))]" />
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 30 }).map((_, i) => <span key={`confetti-${i}`} className="absolute top-[-8%] h-3 w-1.5 rounded-full" style={{ left: `${(i * 37) % 100}%`, backgroundColor: colors[i % colors.length], animation: `finaleConfetti ${3.5 + i % 5 / 2}s ease-in ${i * .08}s infinite`, transform: `rotate(${i * 23}deg)` }} />)}
      {Array.from({ length: 12 }).map((_, i) => <span key={`heart-${i}`} className="absolute text-2xl text-[#ffdce7]/75" style={{ left: `${(i * 43) % 96}%`, top: `${12 + (i * 29) % 76}%`, animation: `finaleHeart ${4 + i % 4 / 2}s ease-in-out ${i / 4}s infinite` }}>{i % 2 ? "✦" : "♡"}</span>)}
      <FloatingBalloons />
    </div>
    <div className="relative z-10 max-w-3xl animate-[finaleContentReveal_1.2s_cubic-bezier(.2,.8,.2,1)_both]">
      <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-[#e78da8]/35 text-[#fff0f5] shadow-[0_0_45px_rgba(239,139,170,.4)]"><Heart className="animate-[heartbeat_1.3s_ease-in-out_infinite] fill-[#f6cad6]" size={28} strokeWidth={1.2} /></div>
      <p className="font-sans text-[11px] font-semibold uppercase tracking-[.32em] text-[#ffd4e1]">A little more love for you</p>
      <h1 className="mt-5 font-serif text-[clamp(3.6rem,11vw,8rem)] leading-[.83] tracking-[-.06em] text-white">Happy birthday,<br /><em className="font-normal text-[#f8b4c9]">Lasya.</em></h1>
      <p className="mx-auto mt-9 max-w-2xl font-serif text-2xl leading-tight text-white/90 md:text-4xl">{birthdayData.finalMessage}</p>
      <p className="mt-7 font-sans text-xs uppercase tracking-[.25em] text-white/65">Keep shining exactly as you are</p>
      <button type="button" onClick={onBack} className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 px-5 py-3 font-sans text-xs font-semibold text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#24131c]" data-testid="button-return-letter"><ArrowLeft size={15} /> Return to your letter</button>
    </div>
  </section>;
}

function PhotoCard({ photo, index, src, onPick, onOpen }: { photo: PhotoSlot; index: number; src?: string; onPick: () => void; onOpen: () => void }) {
  return <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#e8b7c7] bg-[#fff4f7] shadow-[0_14px_35px_rgba(158,76,104,.1)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(158,76,104,.2)]" style={{ animation: `galleryRise .85s cubic-bezier(.2,.8,.2,1) ${index * 110}ms both` }}>
    <button type="button" onClick={onOpen} aria-label={`Open memory: ${photo.caption}`} data-testid={`button-open-memory-${index}`} className="absolute inset-0 z-10 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#c45c80] focus:ring-inset">
      {src ? <img src={src} alt={photo.caption} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /> : <span className="flex h-full flex-col items-center justify-center gap-3 px-5 text-center" style={{ color: colors[index] }}><span className="flex h-14 w-14 items-center justify-center rounded-full border border-current/30 bg-white/70"><ImageOff size={22} strokeWidth={1.5} /></span><span className="font-sans text-[11px] uppercase tracking-[.16em]">Photo slot {String(index + 1).padStart(2, "0")}</span><span className="font-serif text-lg leading-tight text-[#693448]">{photo.note}</span></span>}
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4b2031]/75 to-transparent px-5 pb-4 pt-10 text-left font-sans text-sm text-white">{photo.caption}</span>
    </button>
    <button type="button" onClick={onPick} aria-label={`Choose a photo for ${photo.caption}`} data-testid={`button-upload-memory-${index}`} className="absolute right-3 top-3 z-20 rounded-full bg-[#4b2031]/65 p-2 text-white opacity-90 transition hover:bg-[#c96284] focus:outline-none focus:ring-2 focus:ring-white"><Camera size={16} /></button>
  </div>;
}

function Lightbox({ index, sources, onClose, onPrev, onNext }: { index: number; sources: (string | undefined)[]; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const photo = birthdayData.photos[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { closeRef.current?.focus(); }, []);
  return <div role="dialog" aria-modal="true" aria-label="Memory viewer" className="fixed inset-0 z-50 flex items-center justify-center bg-[#4b2031]/85 p-5 backdrop-blur-sm" onClick={onClose}>
    <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
      <button ref={closeRef} type="button" onClick={onClose} className="absolute -right-1 -top-14 rounded-full p-2 text-white hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Close memory viewer" data-testid="button-close-lightbox"><X size={22} /></button>
      <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-[#fff4f7] shadow-2xl">
        <div className="flex aspect-[4/3] items-center justify-center">{sources[index] ? <img src={sources[index]} alt={photo.caption} className="h-full w-full object-contain" /> : <div className="text-center text-[#b85d7c]"><ImageOff className="mx-auto mb-3" size={34} strokeWidth={1.2} /><p className="font-serif text-2xl">{photo.note}</p><p className="mt-2 font-sans text-xs uppercase tracking-widest">Photo slot {index + 1}</p></div>}</div>
        <div className="flex items-center justify-between border-t border-[#edc5d1] px-5 py-4"><button type="button" onClick={onPrev} className="rounded-full p-2 text-[#b85d7c] hover:bg-[#fde8ef] focus:outline-none focus:ring-2 focus:ring-[#c96284]" aria-label="Previous memory" data-testid="button-previous-memory"><ArrowLeft size={18} /></button><p className="px-3 text-center font-serif text-lg text-[#693448]">{photo.caption}</p><button type="button" onClick={onNext} className="rounded-full p-2 text-[#b85d7c] hover:bg-[#fde8ef] focus:outline-none focus:ring-2 focus:ring-[#c96284]" aria-label="Next memory" data-testid="button-next-memory"><ArrowRight size={18} /></button></div>
      </div>
    </div>
  </div>;
}

function Home() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [finale, setFinale] = useState(false);
  const [music, setMusic] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [sources, setSources] = useState<(string | undefined)[]>(() => [...defaultPhotoSources]);
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [escapeTimer, setEscapeTimer] = useState<number | null>(null);
  const [buttonPos, setButtonPos] = useState<{ x: number; y: number } | null>(null);
  const [escapeSecondsLeft, setEscapeSecondsLeft] = useState<number>(0);

  const moveButtonRandomly = () => {
    const btnWidth = 240;
    const btnHeight = 60;
    const padding = 30;
    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;
    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));
    setButtonPos({ x: randomX, y: randomY });
  };

  const handleButtonHover = (e: MouseEvent | TouchEvent) => {
    if (opening) return;
    if (!escapeTimer) {
      setEscapeTimer(Date.now());
      setEscapeSecondsLeft(30);
      moveButtonRandomly();
      return;
    }
    const elapsed = (Date.now() - escapeTimer) / 1000;
    if (elapsed < 30) {
      e.preventDefault();
      moveButtonRandomly();
    }
  };

  useEffect(() => {
    if (!escapeTimer) return;
    const interval = setInterval(() => {
      const elapsed = (Date.now() - escapeTimer) / 1000;
      const left = Math.max(0, Math.ceil(30 - elapsed));
      setEscapeSecondsLeft(left);
      if (left === 0) {
        setButtonPos(null);
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [escapeTimer]);

  const openSurprise = () => {
    setOpening(true);
    window.setTimeout(() => { setOpening(false); setOpened(true); window.setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" }), 120); }, 1200);
  };
  const selectPhoto = (event: ChangeEvent<HTMLInputElement>, index: number) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSources((current) => current.map((source, i) => i === index ? url : source));
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (lightbox !== null && event.key === "ArrowRight") setLightbox((lightbox + 1) % birthdayData.photos.length);
      if (lightbox !== null && event.key === "ArrowLeft") setLightbox((lightbox - 1 + birthdayData.photos.length) % birthdayData.photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);
  useEffect(() => {
    document.body.style.overflow = finale ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [finale]);
  useEffect(() => { document.title = "For Lasya — A Birthday Letter"; const description = document.querySelector('meta[name="description"]') ?? document.createElement("meta"); description.setAttribute("name", "description"); description.setAttribute("content", "A private birthday letter and family keepsake for Lasya."); document.head.appendChild(description); }, []);

  return <main className="birthday-noise relative min-h-[100dvh] overflow-x-hidden bg-[#fff9fa] text-[#542c3c]">
    <CelebrationBackdrop />
    {!opened ? <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-6 py-20">
      <CelebrationDust />
      <div className={`relative z-10 w-full max-w-[530px] text-center ${opening ? "animate-[reveal_1.2s_ease-in-out_reverse]" : "animate-[reveal_.9s_ease-out]"}`}>
        <div className="mx-auto mb-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#f7d8e1] text-[#b85d7c] shadow-[0_10px_30px_rgba(183,91,124,.18)]"><Cake size={32} strokeWidth={1.3} /></div>
        <p className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[.28em] text-[#b85d7c]">A private birthday letter</p>
        <h1 className="font-serif text-[clamp(3.5rem,12vw,7rem)] leading-[.86] tracking-[-.06em] text-[#672f45]">For {birthdayData.sisterName}<span className="text-[#dc7696]">,</span></h1>
        <p className="mx-auto mt-8 max-w-sm font-sans text-base leading-7 text-[#8c5d6c]">{birthdayData.openingLine}</p>
        <button
          type="button"
          disabled={opening}
          onClick={(e) => {
            if (escapeTimer && (Date.now() - escapeTimer) / 1000 >= 30) {
              openSurprise();
            } else {
              handleButtonHover(e);
            }
          }}
          onMouseEnter={handleButtonHover}
          onTouchStart={handleButtonHover}
          style={buttonPos ? {
            position: 'fixed',
            left: `${buttonPos.x}px`,
            top: `${buttonPos.y}px`,
            zIndex: 100,
            transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
          } : undefined}
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-[#c96284] px-7 py-4 font-sans text-sm font-semibold text-white shadow-[0_12px_25px_rgba(190,81,116,.25)] hover:bg-[#b95173] focus:outline-none focus:ring-2 focus:ring-[#b95173] focus:ring-offset-4 disabled:cursor-wait disabled:opacity-70"
          data-testid="button-open-surprise"
        >
          {opening ? "Opening your surprise…" : "Open your surprise"} <ArrowDown size={16} className="transition group-hover:translate-y-1" />
        </button>
        <p className="mt-5 font-sans text-xs tracking-wide text-[#bb8d9d]">
          {escapeSecondsLeft > 0 ? (
            <span className="text-[#c96284] font-semibold animate-pulse">
              ✨ Catch me if you can! The surprise is locked for another {escapeSecondsLeft}s... ✨
            </span>
          ) : (
            "Take your time. There is no rush here."
          )}
        </p>
      </div>
      {opening && <OpeningParticles />}
    </section> : <div className="animate-[reveal_1.1s_ease-out]">
      <header className="relative flex min-h-[86vh] items-center justify-center overflow-hidden px-6 py-24 text-center"><CelebrationDust /><div className="relative z-10 max-w-4xl"><p className="mb-7 font-sans text-[11px] font-semibold uppercase tracking-[.3em] text-[#c46182]">Today is yours to keep</p><h1 className="font-serif text-[clamp(4rem,14vw,10rem)] leading-[.82] tracking-[-.07em] text-[#672f45]">Happy<br /><em className="font-normal text-[#d76f91]">birthday,</em><br />{birthdayData.sisterName}.</h1><p className="mx-auto mt-10 max-w-md font-sans text-lg leading-8 text-[#805768]">A small collection of reasons you make the world softer, funnier, and far more interesting.</p><ArrowDown className="mx-auto mt-14 animate-bounce text-[#c96284]" size={20} /></div></header>
      <section id="letter" className="mx-auto max-w-6xl px-6 py-24 md:px-12"><div className="grid items-start gap-16 md:grid-cols-[.7fr_1.3fr]"><div className="md:sticky md:top-10"><span className="font-sans text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">01 / from the heart</span><h2 className="mt-5 font-serif text-5xl leading-[.95] tracking-[-.04em] text-[#672f45] md:text-7xl">The part<br />I hope<br /><em className="font-normal text-[#d76f91]">you know.</em></h2></div><div className="rounded-[2.5rem] border border-[#f0cbd6] bg-white p-8 shadow-[0_25px_80px_rgba(174,83,113,.08)] md:p-14"><Heart className="mb-8 fill-[#f5d4de] text-[#c96284]" size={28} strokeWidth={1.2} /><p className="font-serif text-3xl leading-[1.3] text-[#693448] md:text-5xl">“{birthdayData.message}”</p><p className="mt-10 font-sans text-sm font-semibold uppercase tracking-[.18em] text-[#b77b8e]">— {birthdayData.sender}</p></div></div></section>
      <section className="bg-[#fdf0f4] px-6 py-24 md:px-12"><div className="mx-auto max-w-6xl"><div className="mb-14 flex flex-wrap items-end justify-between gap-6"><div><span className="font-sans text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">02 / all of you</span><h2 className="mt-4 font-serif text-5xl tracking-[-.04em] text-[#672f45] md:text-7xl">The things<br /><em className="font-normal text-[#d76f91]">that make you.</em></h2></div><Sparkles className="mr-8 text-[#d88ca5]" size={40} strokeWidth={1} /></div><div className="grid gap-px overflow-hidden rounded-[2rem] border border-[#edc5d1] bg-[#edc5d1] sm:grid-cols-2">{birthdayData.traits.map(([title, copy], i) => <article key={title} className="bg-[#fff9fa] p-8 transition hover:bg-white md:p-12"><span className="font-sans text-xs text-[#c46182]">0{i + 1}</span><h3 className="mt-10 font-serif text-4xl text-[#71374c]">{title}</h3><p className="mt-4 max-w-xs font-sans text-base leading-7 text-[#8b6270]">{copy}</p></article>)}</div></div></section>
      <section className="mx-auto max-w-6xl px-6 py-24 md:px-12"><div className="grid items-center gap-12 md:grid-cols-[1.2fr_.8fr]"><div><span className="font-sans text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">03 / your people</span><h2 className="mt-5 font-serif text-5xl leading-[.98] tracking-[-.04em] text-[#672f45] md:text-7xl">You are<br /><em className="font-normal text-[#d76f91]">so loved.</em></h2><p className="mt-8 max-w-xl font-sans text-lg leading-8 text-[#805768]">{birthdayData.familyNote}</p></div><div className="relative mx-auto flex h-72 w-72 items-center justify-center rounded-full border border-[#e9b9c9] bg-[#fff3f6] text-center shadow-[0_20px_50px_rgba(183,91,124,.12)]"><Star className="absolute -right-4 top-8 fill-[#f6c2d1] text-[#d97999]" size={30} /><Heart className="absolute -left-5 bottom-10 fill-[#f6d4de] text-[#d97999]" size={27} /><p className="max-w-[170px] font-serif text-2xl leading-tight text-[#864a60]">“Our favorite<br />girl, forever.”</p></div></div></section>
      <section className="bg-[#fff1f5] px-6 py-24 md:px-12"><div className="mx-auto max-w-6xl"><div className="mb-12 flex items-end justify-between"><div><span className="font-sans text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">04 / little archive</span><h2 className="mt-4 font-serif text-5xl tracking-[-.04em] text-[#672f45] md:text-7xl">Keep these<br /><em className="font-normal text-[#d76f91]">close.</em></h2></div><p className="hidden max-w-[180px] text-right font-sans text-xs leading-5 text-[#a27483] sm:block">Six places for the memories that make you smile before you even know why.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{birthdayData.photos.map((photo, i) => <div key={photo.filename}><PhotoCard photo={photo} index={i} src={sources[i]} onOpen={() => setLightbox(i)} onPick={() => fileRefs.current[i]?.click()} /><input ref={(element) => { fileRefs.current[i] = element; }} type="file" accept="image/*" onChange={(event) => selectPhoto(event, i)} className="sr-only" aria-label={`Upload photo for ${photo.caption}`} data-testid={`input-photo-${i}`} /></div>)}</div><p className="mt-8 text-center font-sans text-xs tracking-wide text-[#b78998]">Choose local photos to make this archive yours.</p></div></section>
       <section className="relative overflow-hidden px-6 py-32 text-center"><CelebrationDust /><div className="relative z-10 mx-auto max-w-2xl"><span className="font-sans text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">05 / one more thing</span><h2 className="mt-6 font-serif text-5xl leading-tight tracking-[-.04em] text-[#672f45] md:text-7xl">There is one<br /><em className="font-normal text-[#d76f91]">last surprise.</em></h2>{!finale && <button type="button" onClick={() => setFinale(true)} className="mt-12 inline-flex items-center gap-3 rounded-full border border-[#c96284] bg-[#c96284] px-8 py-4 font-sans text-sm font-semibold text-white shadow-[0_12px_25px_rgba(190,81,116,.2)] transition hover:-translate-y-1 hover:bg-[#b95173] focus:outline-none focus:ring-2 focus:ring-[#b95173] focus:ring-offset-4" data-testid="button-final-surprise">Tell me <Sparkles size={16} /></button>}</div></section>
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f0cbd6] px-6 py-7 md:px-12"><p className="font-serif text-xl text-[#8c5267]">Made with a full heart.</p><button type="button" onClick={() => setMusic(!music)} className="inline-flex items-center gap-2 rounded-full border border-[#e8bdcb] px-4 py-2 font-sans text-xs text-[#a5687c] transition hover:bg-[#fff0f4] focus:outline-none focus:ring-2 focus:ring-[#c96284]" aria-pressed={music} data-testid="button-music-toggle">{music ? <Pause size={14} /> : <Play size={14} />} {music ? "Pause the mood" : "A little background music"}<Music2 size={14} className="ml-1 opacity-60" /></button></footer>
    </div>}
     {lightbox !== null && <Lightbox index={lightbox} sources={sources} onClose={() => setLightbox(null)} onPrev={() => setLightbox((lightbox - 1 + birthdayData.photos.length) % birthdayData.photos.length)} onNext={() => setLightbox((lightbox + 1) % birthdayData.photos.length)} />}
     {finale && <SurprisePage onBack={() => setFinale(false)} />}
  </main>;
}

function Router() {
  return <RoutedErrorBoundary><Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch></RoutedErrorBoundary>;
}
function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}
function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}
export default App;