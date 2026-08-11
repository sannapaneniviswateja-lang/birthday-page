import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Cake,
  Camera,
  ChevronDown,
  Gift,
  Heart,
  ImageOff,
  Music2,
  Pause,
  PartyPopper,
  Play,
  Sparkles,
  Star,
  X,
} from "lucide-react";

type PhotoSlot = { filename: string; caption: string; note: string };

export const birthdayData = {
  sisterName: "Lasya",
  sender: "Your favorite sibling",
  openingLine: "A little pink envelope, filled with the truest things.",
  message:
    "You have this rare way of making people feel safe to be completely themselves. You notice the quiet things, show up with your whole heart, and somehow make even ordinary Tuesday stories worth retelling.",
  traits: [
    ["Heart", "You love with your sleeves rolled up. It is your superpower."],
    ["Intelligence", "You ask better questions, then turn the answers into something beautiful."],
    ["Confidence", "Not loud for the sake of it — steady, self-possessed, and entirely your own."],
    ["Playful self-love", "You know how to laugh at yourself, celebrate yourself, and keep becoming."],
  ],
  familyNote:
    "Mom and Dad are so proud of the woman you are. We are, too — not just on your birthday, but in all the small, unphotographed moments.",
  finalMessage:
    "The best part of growing up beside you is knowing there is still so much joy ahead. I love you, Lasya. Always.",
  photos: [
    { filename: "memory-01.jpg", caption: "The beginning of every good story", note: "Add a favorite early memory" },
    { filename: "memory-02.jpg", caption: "Your laugh, caught in the wild", note: "Add a candid laugh" },
    { filename: "memory-03.jpg", caption: "A day worth keeping", note: "Add a shared adventure" },
    { filename: "memory-04.jpg", caption: "The people who cheer loudest", note: "Add a family moment" },
    { filename: "memory-05.jpg", caption: "Proof that ordinary can be magic", note: "Add a quiet favorite" },
    { filename: "memory-06.jpg", caption: "More chapters, please", note: "Add a recent favorite" },
  ] as PhotoSlot[],
};

const colors = ["#e78da8", "#f3b5c7", "#d86f92", "#f5d0db", "#bf5f82", "#e9a0b6"];

function Placeholder({ photo, index, onClick }: { photo: PhotoSlot; index: number; onClick: () => void }) {
  const [missing, setMissing] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#e8b7c7] bg-[#fff4f7] text-left shadow-[0_14px_35px_rgba(158,76,104,.1)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(158,76,104,.2)] focus:outline-none focus:ring-2 focus:ring-[#c45c80] focus:ring-offset-2"
      aria-label={`Open memory: ${photo.caption}`}
    >
      {!missing ? (
        <img
          src={`/__mockup/images/${photo.filename}`}
          alt={photo.caption}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          onError={() => setMissing(true)}
        />
      ) : (
        <span className="flex h-full flex-col items-center justify-center gap-3 px-5 text-center" style={{ color: colors[index] }}>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-current/30 bg-white/70">
            <ImageOff size={22} strokeWidth={1.5} />
          </span>
          <span className="font-['DM_Sans'] text-[11px] uppercase tracking-[.16em]">Photo slot {String(index + 1).padStart(2, "0")}</span>
          <span className="font-['Playfair_Display'] text-lg leading-tight text-[#693448]">{photo.note}</span>
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4b2031]/75 to-transparent px-5 pb-4 pt-10 font-['DM_Sans'] text-sm text-white">{photo.caption}</span>
      <Camera className="absolute right-4 top-4 text-white opacity-0 drop-shadow group-hover:opacity-100" size={17} />
    </button>
  );
}

export default function BirthdaySurprise() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [finale, setFinale] = useState(false);
  const [music, setMusic] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openSurprise = () => {
    setOpening(true);
    window.setTimeout(() => {
      setOpening(false);
      setOpened(true);
      window.setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" }), 120);
    }, 1900);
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

  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#fff9fa] text-[#542c3c] selection:bg-[#f3b5c7]">
      <style>{`
        @keyframes floatUp { 0%,100% { transform:translateY(0) rotate(0); } 50% { transform:translateY(-16px) rotate(5deg); } }
        @keyframes riseCelebration { 0% { opacity:0; transform:translate3d(0,20px,0) rotate(-10deg) scale(.72); } 12% { opacity:.72; } 78% { opacity:.48; } 100% { opacity:0; transform:translate3d(20px,-112vh,0) rotate(18deg) scale(1); } }
        @keyframes drift { 0% { transform:translateY(100vh) rotate(0); opacity:0; } 15%,85% { opacity:.7; } 100% { transform:translateY(-10vh) rotate(240deg); opacity:0; } }
        @keyframes sealOpen { 0% { transform:rotateX(0); } 100% { transform:rotateX(180deg); } }
        @keyframes reveal { 0% { opacity:0; transform:translateY(18px) scale(.97); } 100% { opacity:1; transform:none; } }
        @keyframes pop { 0% { transform:scale(.7); opacity:0; } 60% { transform:scale(1.1); opacity:1; } 100% { transform:scale(1); opacity:1; } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration:.01ms !important; scroll-behavior:auto !important; transition-duration:.01ms !important; } }
      `}</style>
      <CelebrationBackdrop />
      {!opened ? (
        <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-6 py-20">
          <CelebrationDust />
          <div className={`relative z-10 w-full max-w-[530px] text-center ${opening ? "animate-[reveal_1.2s_ease-in-out_reverse]" : "animate-[reveal_.9s_ease-out]"}`}>
            <div className="mx-auto mb-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#f7d8e1] text-[#b85d7c] shadow-[0_10px_30px_rgba(183,91,124,.18)]"><Cake size={32} strokeWidth={1.3} /></div>
            <p className="mb-5 font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[.28em] text-[#b85d7c]">A private birthday letter</p>
            <h1 className="font-['Playfair_Display'] text-[clamp(3.5rem,12vw,7rem)] leading-[.86] tracking-[-.06em] text-[#672f45]">For {birthdayData.sisterName}<span className="text-[#dc7696]">,</span></h1>
            <p className="mx-auto mt-8 max-w-sm font-['DM_Sans'] text-base leading-7 text-[#8c5d6c]">{birthdayData.openingLine}</p>
            <button type="button" disabled={opening} onClick={openSurprise} className="group mt-12 inline-flex items-center gap-3 rounded-full bg-[#c96284] px-7 py-4 font-['DM_Sans'] text-sm font-semibold text-white shadow-[0_12px_25px_rgba(190,81,116,.25)] transition hover:-translate-y-1 hover:bg-[#b95173] focus:outline-none focus:ring-2 focus:ring-[#b95173] focus:ring-offset-4 disabled:cursor-wait disabled:opacity-70">
              {opening ? "Opening your surprise…" : "Open your surprise"} <ArrowDown size={16} className="transition group-hover:translate-y-1" />
            </button>
            <p className="mt-5 font-['DM_Sans'] text-xs tracking-wide text-[#bb8d9d]">Take your time. There is no rush here.</p>
          </div>
          {opening && <OpeningParticles />}
        </section>
      ) : (
        <div className="animate-[reveal_1.1s_ease-out]">
          <header className="relative flex min-h-[86vh] items-center justify-center overflow-hidden px-6 py-24 text-center">
            <CelebrationDust />
            <div className="relative z-10 max-w-4xl">
              <p className="mb-7 font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[.3em] text-[#c46182]">Today is yours to keep</p>
              <h1 className="font-['Playfair_Display'] text-[clamp(4rem,14vw,10rem)] leading-[.82] tracking-[-.07em] text-[#672f45]">Happy<br /><em className="font-normal text-[#d76f91]">birthday,</em><br />{birthdayData.sisterName}.</h1>
              <p className="mx-auto mt-10 max-w-md font-['DM_Sans'] text-lg leading-8 text-[#805768]">A small collection of reasons you make the world softer, funnier, and far more interesting.</p>
              <ArrowDown className="mx-auto mt-14 animate-bounce text-[#c96284]" size={20} />
            </div>
          </header>

          <section id="letter" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
            <div className="grid items-start gap-16 md:grid-cols-[.7fr_1.3fr]">
              <div className="md:sticky md:top-10">
                <span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">01 / from the heart</span>
                <h2 className="mt-5 font-['Playfair_Display'] text-5xl leading-[.95] tracking-[-.04em] text-[#672f45] md:text-7xl">The part<br />I hope<br /><em className="font-normal text-[#d76f91]">you know.</em></h2>
              </div>
              <div className="rounded-[2.5rem] border border-[#f0cbd6] bg-[#fff] p-8 shadow-[0_25px_80px_rgba(174,83,113,.08)] md:p-14">
                <Heart className="mb-8 fill-[#f5d4de] text-[#c96284]" size={28} strokeWidth={1.2} />
                <p className="font-['Playfair_Display'] text-3xl leading-[1.3] text-[#693448] md:text-5xl">“{birthdayData.message}”</p>
                <p className="mt-10 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[.18em] text-[#b77b8e]">— {birthdayData.sender}</p>
              </div>
            </div>
          </section>

          <section className="bg-[#fdf0f4] px-6 py-24 md:px-12">
            <div className="mx-auto max-w-6xl">
              <div className="mb-14 flex flex-wrap items-end justify-between gap-6"><div><span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">02 / all of you</span><h2 className="mt-4 font-['Playfair_Display'] text-5xl tracking-[-.04em] text-[#672f45] md:text-7xl">The things<br /><em className="font-normal text-[#d76f91]">that make you.</em></h2></div><Sparkles className="mr-8 text-[#d88ca5]" size={40} strokeWidth={1} /></div>
              <div className="grid gap-px overflow-hidden rounded-[2rem] border border-[#edc5d1] bg-[#edc5d1] sm:grid-cols-2">
                {birthdayData.traits.map(([title, copy], i) => <article key={title} className="bg-[#fff9fa] p-8 transition hover:bg-white md:p-12"><span className="font-['DM_Sans'] text-xs text-[#c46182]">0{i + 1}</span><h3 className="mt-10 font-['Playfair_Display'] text-4xl text-[#71374c]">{title}</h3><p className="mt-4 max-w-xs font-['DM_Sans'] text-base leading-7 text-[#8b6270]">{copy}</p></article>)}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 py-24 md:px-12">
            <div className="grid items-center gap-12 md:grid-cols-[1.2fr_.8fr]">
              <div><span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">03 / your people</span><h2 className="mt-5 font-['Playfair_Display'] text-5xl leading-[.98] tracking-[-.04em] text-[#672f45] md:text-7xl">You are<br /><em className="font-normal text-[#d76f91]">so loved.</em></h2><p className="mt-8 max-w-xl font-['DM_Sans'] text-lg leading-8 text-[#805768]">{birthdayData.familyNote}</p></div>
              <div className="relative mx-auto flex h-72 w-72 items-center justify-center rounded-full border border-[#e9b9c9] bg-[#fff3f6] text-center shadow-[0_20px_50px_rgba(183,91,124,.12)]"><Star className="absolute -right-4 top-8 fill-[#f6c2d1] text-[#d97999]" size={30} /><Heart className="absolute -left-5 bottom-10 fill-[#f6d4de] text-[#d97999]" size={27} /><p className="max-w-[170px] font-['Playfair_Display'] text-2xl leading-tight text-[#864a60]">“Our favorite<br />girl, forever.”</p></div>
            </div>
          </section>

          <section className="bg-[#fff1f5] px-6 py-24 md:px-12"><div className="mx-auto max-w-6xl"><div className="mb-12 flex items-end justify-between"><div><span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">04 / little archive</span><h2 className="mt-4 font-['Playfair_Display'] text-5xl tracking-[-.04em] text-[#672f45] md:text-7xl">Keep these<br /><em className="font-normal text-[#d76f91]">close.</em></h2></div><p className="hidden max-w-[180px] text-right font-['DM_Sans'] text-xs leading-5 text-[#a27483] sm:block">Six places for the memories that make you smile before you even know why.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{birthdayData.photos.map((photo, i) => <Placeholder key={photo.filename} photo={photo} index={i} onClick={() => setLightbox(i)} />)}</div><p className="mt-8 text-center font-['DM_Sans'] text-xs tracking-wide text-[#b78998]">Photo slots are ready for your own memories · add files to public/images/</p></div></section>

          <section className="relative overflow-hidden px-6 py-32 text-center"><CelebrationDust /><div className="relative z-10 mx-auto max-w-2xl"><span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[.24em] text-[#c46182]">05 / one more thing</span><h2 className="mt-6 font-['Playfair_Display'] text-5xl leading-tight tracking-[-.04em] text-[#672f45] md:text-7xl">There is one<br /><em className="font-normal text-[#d76f91]">last surprise.</em></h2>{finale ? <div className="mt-12 animate-[pop_.7s_ease-out] rounded-[2rem] border border-[#edb9ca] bg-white p-8 shadow-[0_20px_60px_rgba(174,83,113,.14)] md:p-12"><Heart className="mx-auto mb-6 fill-[#f6cad6] text-[#c96284]" size={30} /><p className="font-['Playfair_Display'] text-3xl leading-tight text-[#693448]">{birthdayData.finalMessage}</p></div> : <button type="button" onClick={() => setFinale(true)} className="mt-12 inline-flex items-center gap-3 rounded-full border border-[#c96284] bg-[#c96284] px-8 py-4 font-['DM_Sans'] text-sm font-semibold text-white shadow-[0_12px_25px_rgba(190,81,116,.2)] transition hover:-translate-y-1 hover:bg-[#b95173] focus:outline-none focus:ring-2 focus:ring-[#b95173] focus:ring-offset-4">Tell me <Sparkles size={16} /></button>}</div></section>

          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f0cbd6] px-6 py-7 md:px-12"><p className="font-['Playfair_Display'] text-xl text-[#8c5267]">Made with a full heart.</p><button type="button" onClick={() => setMusic(!music)} className="inline-flex items-center gap-2 rounded-full border border-[#e8bdcb] px-4 py-2 font-['DM_Sans'] text-xs text-[#a5687c] transition hover:bg-[#fff0f4] focus:outline-none focus:ring-2 focus:ring-[#c96284]" aria-pressed={music}>{music ? <Pause size={14} /> : <Play size={14} />} {music ? "Pause the mood" : "A little background music"}</button></footer>
        </div>
      )}
      {lightbox !== null && <Lightbox index={lightbox} onClose={() => setLightbox(null)} onPrev={() => setLightbox((lightbox - 1 + birthdayData.photos.length) % birthdayData.photos.length)} onNext={() => setLightbox((lightbox + 1) % birthdayData.photos.length)} />}
    </main>
  );
}

function CelebrationDust() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">{Array.from({ length: 14 }).map((_, i) => <span key={i} className="absolute h-2 w-2 rounded-full opacity-50" style={{ left: `${(i * 17) % 100}%`, top: `${(i * 29) % 100}%`, backgroundColor: colors[i % colors.length], animation: `floatUp ${4 + (i % 4)}s ease-in-out ${i / 5}s infinite` }} />)}</div>;
}

function CelebrationBackdrop() {
  const decorations = [
    { Icon: Cake, left: "6%", top: "9%", size: 38, delay: "0s" },
    { Icon: PartyPopper, left: "88%", top: "13%", size: 34, delay: "1.2s" },
    { Icon: Gift, left: "12%", top: "39%", size: 30, delay: "2.2s" },
    { Icon: Cake, left: "91%", top: "47%", size: 30, delay: ".8s" },
    { Icon: Sparkles, left: "5%", top: "73%", size: 32, delay: "1.8s" },
    { Icon: PartyPopper, left: "84%", top: "81%", size: 36, delay: "2.8s" },
    { Icon: Gift, left: "47%", top: "94%", size: 28, delay: "1.4s" },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute -left-28 top-[4%] h-80 w-80 rounded-full bg-[#f8dce5]/55 blur-3xl" />
      <div className="absolute -right-24 top-[24%] h-96 w-96 rounded-full bg-[#f7e6eb]/75 blur-3xl" />
      <div className="absolute left-[28%] top-[58%] h-72 w-72 rounded-full bg-[#fbe8ee]/60 blur-3xl" />
      {decorations.map(({ Icon, left, top, size, delay }, index) => (
        <span
          key={`${left}-${top}`}
          className="absolute text-[#c96284]/25"
          style={{ left, top, animation: `floatUp ${6 + (index % 3)}s ease-in-out ${delay} infinite` }}
        >
          <Icon size={size} strokeWidth={1.15} />
        </span>
      ))}
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={`confetti-${index}`}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#e7a0b6]/35"
          style={{
            left: `${(index * 23) % 100}%`,
            top: `${(index * 37) % 100}%`,
            animation: `floatUp ${5 + (index % 4)}s ease-in-out ${index / 4}s infinite`,
          }}
        />
      ))}
      <FloatingCelebrations />
    </div>
  );
}

function FloatingCelebrations() {
  const rising = [
    { Icon: Cake, left: "3%", delay: "0s", duration: "17s", size: 30 },
    { Icon: PartyPopper, left: "15%", delay: "6s", duration: "19s", size: 27 },
    { Icon: Gift, left: "29%", delay: "2.5s", duration: "21s", size: 28 },
    { Icon: Cake, left: "44%", delay: "9s", duration: "18s", size: 34 },
    { Icon: Sparkles, left: "60%", delay: "4s", duration: "16s", size: 25 },
    { Icon: PartyPopper, left: "74%", delay: "11s", duration: "22s", size: 29 },
    { Icon: Cake, left: "88%", delay: "7s", duration: "20s", size: 31 },
  ];

  return (
    <>
      {rising.map(({ Icon, left, delay, duration, size }, index) => (
        <span
          key={`${left}-${delay}`}
          className="absolute bottom-[-8%] text-[#cf7390]/30"
          style={{
            left,
            animation: `riseCelebration ${duration} linear ${delay} infinite`,
          }}
        >
          <Icon size={size} strokeWidth={1.1} />
        </span>
      ))}
      {Array.from({ length: 10 }).map((_, index) => (
        <span
          key={`rising-heart-${index}`}
          className="absolute bottom-[-8%] h-2.5 w-2.5 rotate-45 rounded-[2px] bg-[#e399ae]/35 after:absolute after:-left-1 after:top-0 after:h-2.5 after:w-2.5 after:rounded-full after:bg-[#e399ae]/35 before:absolute before:-top-1 before:left-0 before:h-2.5 before:w-2.5 before:rounded-full before:bg-[#e399ae]/35"
          style={{
            left: `${8 + ((index * 19) % 86)}%`,
            animation: `riseCelebration ${15 + (index % 5)}s linear ${index * 1.7}s infinite`,
          }}
        />
      ))}
    </>
  );
}

function OpeningParticles() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">{Array.from({ length: 34 }).map((_, i) => <span key={i} className="absolute h-3 w-2 rounded-full" style={{ left: `${(i * 31) % 100}%`, top: "52%", backgroundColor: colors[i % colors.length], animation: `drift ${1.2 + (i % 6) / 5}s ease-out ${i / 35}s both`, transform: `rotate(${i * 24}deg)` }} />)}</div>;
}

function Lightbox({ index, onClose, onPrev, onNext }: { index: number; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const photo = birthdayData.photos[index];
  const [missing, setMissing] = useState(false);
  return <div role="dialog" aria-modal="true" aria-label="Memory viewer" className="fixed inset-0 z-50 flex items-center justify-center bg-[#4b2031]/85 p-5 backdrop-blur-sm" onClick={onClose}><div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}><button type="button" onClick={onClose} className="absolute -right-1 -top-14 rounded-full p-2 text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Close memory viewer"><X size={22} /></button><div className="overflow-hidden rounded-[2rem] border border-white/20 bg-[#fff4f7] shadow-2xl"><div className="flex aspect-[4/3] items-center justify-center">{!missing ? <img src={`/__mockup/images/${photo.filename}`} alt={photo.caption} className="h-full w-full object-contain" onError={() => setMissing(true)} /> : <div className="text-center text-[#b85d7c]"><ImageOff className="mx-auto mb-3" size={34} strokeWidth={1.2} /><p className="font-['Playfair_Display'] text-2xl">{photo.note}</p><p className="mt-2 font-['DM_Sans'] text-xs uppercase tracking-widest">Photo slot {index + 1}</p></div>}</div><div className="flex items-center justify-between border-t border-[#edc5d1] px-5 py-4"><button type="button" onClick={onPrev} className="rounded-full p-2 text-[#b85d7c] hover:bg-[#fde8ef] focus:outline-none focus:ring-2 focus:ring-[#c96284]" aria-label="Previous memory"><ArrowLeft size={18} /></button><p className="font-['Playfair_Display'] text-lg text-[#693448]">{photo.caption}</p><button type="button" onClick={onNext} className="rounded-full p-2 text-[#b85d7c] hover:bg-[#fde8ef] focus:outline-none focus:ring-2 focus:ring-[#c96284]" aria-label="Next memory"><ArrowRight size={18} /></button></div></div></div></div>;
}