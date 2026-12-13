import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import castle from "@/assets/castle-background.webp";
import flower2 from "@/assets/flower2-decoration.webp";
import flower2b from "@/assets/flower-decoration.webp";
import flower8 from "@/assets/flower8-decoration.webp";
import song from "@/assets/wedding-music.mp3";
import envelopeBackground from "@/assets/envelope-background.webp";
import envelopeCover from "@/assets/envelope-cover.webp";
import stringDecoration from "@/assets/string-decoration.webp";
import weddingPhoto from "@/assets/couple-photo.jpg";
import venuePhoto from "@/assets/venue.webp";
export const Route = createFileRoute("/")({
head: () => ({
  meta: [
    {
      title: " Mubarak & Fida  | Together Forever",
    },
    {
      name: "description",
      content:
        "With the blessings of Allah and our families, we joyfully invite you to celebrate the beginning of our forever. Open our wedding invitation and share in our happiness.",
    },
    {
      property: "og:title",
      content: "  Mubarak & Fida  ",
    },
    {
      property: "og:description",
      content:
        "Two hearts, one beautiful journey. You're warmly invited to celebrate our special day. Bismillah.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://mubarak-fida-wedding.vercel.app/",
    },
    {
      property: "og:image",
      content: "https://mubarak-fida-wedding.vercel.app/wedding-preview.webp",
    },
    {
      property: "og:image:width",
      content: "1200",
    },
    {
      property: "og:image:height",
      content: "630",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "  Mubarak & Fida  ",
    },
    {
      name: "twitter:description",
      content: "Two hearts, one beautiful journey. Bismillah.",
    },
    {
      name: "twitter:image",
      content: "https://mubarak-fida-wedding.vercel.app/wedding-preview.webp",
    },
  ],
}),
  component: Index,
});

const WEDDING = new Date("2026-12-31T11:00:00+05:30");const MAPS = "https://maps.app.goo.gl/2xdKCaMucqsvwuPA6";
function Flowers({ left, right, faded }: { left: string; right: string; faded?: boolean }) {
  const o = faded ? "opacity-80" : "opacity-100";
  return (
    <>
      <img src={left} alt="" aria-hidden className={`pointer-events-none absolute -left-10 top-[58%] vivid-flower w-28 -translate-y-1/2 sway sm:-left-20 sm:w-44 ${o}`} />
      <img src={right} alt="" aria-hidden className={`pointer-events-none absolute -right-10 top-[58%] vivid-flower w-28 -translate-y-1/2 -scale-x-100 sway sm:-right-20 sm:w-44 ${o}`} />
    </>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-xl rounded-[2rem] border border-gold/60 bg-cream px-8 py-12 text-center shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--cocoa)_55%,transparent)] sm:px-14 ${className}`}>
      <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold/40" />
      {children}
    </div>
  );
}

const Label = ({ children }: { children: ReactNode }) => (
  <p className="mb-6 text-m font-semibold tracking-[0.4em] text-gold">{children}</p>
);
const Divider = () => <div className="mx-auto my-6 h-px w-24 bg-gold/60" />;
function DateBlock({ time }: { time: string }) {
  return (
    <div className="mt-4 flex w-full items-center justify-center gap-2 text-cocoa sm:gap-5">

      <div className="min-w-0 flex-1 text-right text-s tracking-[0.12em] sm:text-base sm:tracking-[0.2em]">
        <div>AT {time}</div>
        <div>THURSDAY</div>
      </div>

      <div className="shrink-0 border-x border-gold/60 px-3 font-serif text-5xl sm:px-5">
        31
      </div>

      <div className="min-w-0 flex-1 text-left text-s tracking-[0.12em] sm:text-base sm:tracking-[0.2em]">
        <div>DECEMBER</div>
        <div>2026</div>
      </div>

    </div>
  );
}

function Envelope({ onOpen, closing }: { onOpen: () => void; closing: boolean }) {
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-envelope px-6 ${closing ? "env-out" : ""}`}>
      <button onClick={onOpen} className="group relative w-full max-w-sm rise">
        <Card className="opening-card py-16 transition-transform duration-500 group-hover:-translate-y-1">
          <Flowers left={flower2} right={flower2b} />
          <p className="text-m font-semibold tracking-[0.4em] text-cocoa">TOGETHER WITH THEIR FAMILIES</p>
<h1 className="my-6 font-script text-6xl gold-foil">
  Mubarak
  <span className="block my-2 text-3xl">&amp;</span>
  Fida
</h1>          <p className="font-semibold tracking-[0.25em] text-cocoa">
   31 December 2026
</p>
          <Divider />
          <p className="font-serif text-xl font-medium italic text-cocoa">Cordially Invites</p>
          <p className="mt-8 animate-pulse text-base font-semibold tracking-[0.3em] text-cocoa">TAP TO OPEN</p>
        </Card>
      </button>
    </div>
  );
}




function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const remaining = Math.max(
    0,
    WEDDING.getTime() - (now ?? WEDDING.getTime())
  );

  const parts = [
    ["DAYS", Math.floor(remaining / 86400000)],
    ["HOURS", Math.floor(remaining / 3600000) % 24],
    ["MINUTES", Math.floor(remaining / 60000) % 60],
    ["SECONDS", Math.floor(remaining / 1000) % 60],
  ] as const;

  return (
    <div className="mx-auto max-w-3xl">

      {/* Heading outside the countdown card */}
      <h2 className="mb-8 text-center font-script text-5xl text-cocoa sm:text-6xl">
        Until Forever Begins
      </h2>

      {/* Countdown card */}
      <div className="royal-countdown relative overflow-hidden rounded-[2rem] border border-gold/70 px-5 py-12 sm:rounded-[2.5rem] sm:px-12 sm:py-16">

        {/* Decorative inner frame */}
        <div className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-[#e8d5a5]/50 sm:inset-3 sm:rounded-[2rem]" />

        <div className="relative z-10">
        {/* Countdown tiles */}
        <div className="grid grid-cols-4 gap-2 sm:gap-5">
          {parts.map(([label, value]) => (
            <div
              key={label}
              className="royal-tile flex min-w-0 flex-col items-center justify-center rounded-xl border border-gold/50 px-1 py-5 sm:rounded-2xl sm:py-7"
            >
              <span className="font-serif text-3xl font-semibold tabular-nums text-[#f5e5bd] sm:text-5xl md:text-6xl">
                {now === null ? "--" : String(value).padStart(2, "0")}
              </span>

              <span className="mt-3 text-[8px] font-bold tracking-[0.12em] text-[#e8d5a5] sm:text-m sm:tracking-[0.2em]">
                {label}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center font-serif text-base italic text-[#f0e3c9] sm:text-lg">
          A beautiful beginning, a lifetime of love.
        </p>
      </div>
        </div>
      </div>
  );
}

function Calendar() {
  // December 2026
  const offset = new Date(2026, 11, 1).getDay();
  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: 31 }, (_, i) => i + 1),
  ];

  return (
    <div className="relative mx-auto max-w-md rounded-[2rem] border border-gold royal-calendar px-6 py-10 text-center">
      <img
        src={flower2}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-12 -top-14 w-28 sway sm:-left-20 sm:w-40"
      />
      <img
        src={flower8}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -bottom-14 -right-12 w-28 sway sm:-right-20 sm:w-40"
      />

      <p className="font-script text-5xl gold-foil">December</p>
      <p className="mb-6 tracking-[0.4em] text-champagne">2026</p>

      <div className="grid grid-cols-7 gap-y-3 text-base text-cream">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} className="text-base font-semibold text-champagne">
            {d}
          </div>
        ))}

        {cells.map((c, i) => (
          <div key={i} className="relative flex h-10 items-center justify-center">
          {c === 31 ? (
              <span className="relative flex h-10 w-10 items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="absolute inset-0 h-full w-full fill-mauve-heart"
                >
                  <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4 6.4 4c2.4 0 4 1.4 5.6 3.3C13.6 5.4 15.2 4 17.6 4 21.7 4 23.6 8.4 22 11.7 19.5 16.4 12 21 12 21z" />
                </svg>
                <span className="relative -mt-1 font-semibold text-cream">
                  31
                </span>
              </span>
            ) : (
              c
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


function MusicButton({ audio, playing, toggle }: { audio: React.RefObject<HTMLAudioElement | null>; playing: boolean; toggle: () => void }) {
  return (
    <>
      <audio ref={audio} src={song} loop preload="auto" />
      <button
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-cocoa text-cream shadow-[0_15px_35px_-12px_color-mix(in_oklab,var(--cocoa)_80%,transparent)] transition hover:scale-105 sm:bottom-8 sm:right-8"
      >
        {playing && <span className="absolute inset-0 animate-ping rounded-full border border-gold/50" />}
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-current"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" /></svg>
        )}
      </button>
    </>
  );
}

function Section({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <section ref={ref} className={`reveal relative px-8 py-14 sm:py-20 ${inView ? "in" : ""}`}>{children}</section>;
}

function Index() {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const ceremonyRef = useRef<HTMLDivElement>(null);
  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (a.paused) { void a.play().then(() => setPlaying(true)).catch(() => {}); } else { a.pause(); setPlaying(false); }
  };
const openInvite = () => {
  const a = audio.current;

  setOpen(true);

  if (a) {
    a.volume = 0.5;
    a.currentTime = 0;

    void a.play()
      .then(() => setPlaying(true))
      .catch((error) => {
        console.error("Wedding music could not start:", error);
      });
  }

  setTimeout(() => {
    setGone(true);
    setAutoScroll(true);
  }, 1000);
};
// Automatic scrolling after envelope opens
useEffect(() => {
  if (!autoScroll) return;

  let animationFrame = 0;
  let timer: number;
  let lastTime = 0;
  let stopped = false;

  const stopScroll = () => {
    stopped = true;
    cancelAnimationFrame(animationFrame);
    window.clearTimeout(timer);
  };

  const scroll = (time: number) => {
    if (stopped) return;

    if (!lastTime) lastTime = time;

    const delta = time - lastTime;
    lastTime = time;

    window.scrollBy(0, (delta / 1000) * 60);

    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    if (window.scrollY >= maxScroll - 2) {
      stopScroll();
      return;
    }

    animationFrame = requestAnimationFrame(scroll);
  };

  timer = window.setTimeout(() => {
    lastTime = 0;
    animationFrame = requestAnimationFrame(scroll);
  }, 1500);

  window.addEventListener("wheel", stopScroll, { passive: true });
  window.addEventListener("touchstart", stopScroll, { passive: true });

  return () => {
    stopScroll();
    window.removeEventListener("wheel", stopScroll);
    window.removeEventListener("touchstart", stopScroll);
  };
}, [autoScroll]);


return (
  <div>
    {!gone && (
      <Envelope onOpen={openInvite} closing={open} />
    )}

    <MusicButton audio={audio} playing={playing} toggle={toggle} />

<header className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-12">

  {/* Background */}
  <div
    className="absolute inset-0 bg-cover bg-bottom opacity-60"
    style={{ backgroundImage: `url(${castle})` }}
  />

  {/* Envelope composition */}
  <div className="relative z-10 mx-auto w-full max-w-[380px]">
    <div className="relative aspect-[292/341] w-full">

      {/* Background envelope */}
      <img
        src={envelopeBackground}
        alt=""
        className="absolute inset-0 z-10 w-full"
      />

      {/* Your photograph */}
      <div
        className="absolute left-[12%] top-[18%] z-20 w-[79.5%]"
        style={{
          animation: "dbrFloat 7.3s ease-in-out infinite",
          ["--dbr-float" as string]: "-7px",
        }}
      >
<div className="aspect-[232/206] rotate-[3.92deg] border-[5px] border-white bg-white shadow-[2px_2px_4px_rgba(0,0,0,0.25)]">
  <img
    src={weddingPhoto}
    alt="Wedding photograph"
    className="h-full w-full object-cover"
  />
</div>
</div>

      {/* Front envelope */}
      <img
        src={envelopeCover}
        alt=""
        className="absolute left-0 top-[43.1%] z-30 w-full"
      />

      {/* Right flower */}
      <img
        src={flower2b}
        alt=""
        className="absolute left-[65.8%] top-[69.5%] z-[35] w-[54.5%] object-contain"
      />

      {/* Left flower */}
      <img
        src={flower8}
        alt=""
        className="absolute -left-[12%] top-[33.1%] z-[36] w-[39.4%] object-contain"
      />

      {/* String decoration */}
      <img
        src={stringDecoration}
        alt=""
        className="absolute left-[14.4%] top-[12.3%] z-[37] w-[22.3%] object-contain"
      />

    </div>

{/* Names below the envelope */}
<div className="relative z-10 mt-16 mx-auto w-fit px-10 py-6 text-center
  before:absolute before:inset-0 before:-z-10
  before:rounded-full
  before:bg-[rgba(255,250,239,0.55)]
  before:blur-2xl">

  <h1 className="font-script text-5xl text-[#713B55] sm:text-7xl">
    Mubarak
  </h1>

  <p className="my-2 font-script text-4xl text-[#713B55]">&amp;</p>

  <h2 className="font-script text-5xl text-[#713B55] sm:text-7xl">
    Fida
  </h2>
</div>
  </div>
</header>

<div ref={ceremonyRef}>
  <Section>
    <Card>
<div className="mt-4">
  <Flowers left={flower2} right={flower2b} />
</div>
      {/* Heading */}
      <h2 className="mt-2 mb-6 font-script text-5xl text-cocoa sm:text-7xl">
        Ceremony Info
      </h2>


      {/* Islamic Quote */}
      <div className="mx-auto mt-10 max-w-lg px-2 sm:mt-12">
        <p
className="font-arabic text-2xl font-bold leading-[2] text-[#B88632] sm:text-3xl sm:leading-[2.1]"          dir="rtl"
        >
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ
          أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
        </p>

        <p className="mt-5 font-serif text-base italic leading-relaxed text-cocoa sm:text-lg">
          “And among His signs is that He created for you spouses
          from among yourselves so that you may find comfort in them.”
        </p>
      </div>

      <Divider />

      {/* Wedding Announcement */}
      <p className="mt-6 font-script text-2xl leading-snug text-gold-deep sm:mt-8 sm:text-3xl">
        With hearts full of happiness
        <br />
        we announce our wedding
      </p>

      {/* Bride */}
      <h3 className="mt-6 font-script text-4xl leading-tight text-cocoa sm:text-5xl md:text-6xl">
        Mubarak
      </h3>

      <div className="mt-2 font-serif">
        <p className="text-m uppercase tracking-[0.2em] text-gold-deep">
          Son of
        </p>
        <p className="mt-1 text-base sm:text-base">
          Musthafa & Nishath
        </p>
          <p className="mt-2 text-base leading-relaxed text-cocoa">
   Cholakkal kalengal ( H ) Cheriyamundam 
  </p>
      </div>

      {/* Ampersand */}
      <p className="mb-3 mt-6 font-script text-3xl leading-none text-gold-deep sm:text-4xl">
        &amp;
      </p>

      {/* Groom */}
      <h3 className="font-script text-4xl leading-tight text-cocoa sm:text-5xl md:text-6xl">
        Fida
      </h3>

      <div className="mt-2 font-serif">
        <p className="text-m uppercase tracking-[0.2em] text-gold-deep">
         Daughter of
        </p>
        <p className="mt-1 text-base sm:text-base">
          Farook & Sakeena
        </p>
             <p className="mt-2 text-base leading-relaxed text-cocoa">
 KODASSERI (H)
Kott Kakkadavu, Tirur 
  </p>
      </div>

      <Divider />

      {/* Venue and Date */}
      <div className="mt-6 text-center">
        <p className="font-serif text-m font-semibold tracking-[0.35em] text-gold-deep sm:text-base">
          WEDDING CEREMONY
        </p>

        <p className="mt-4 font-serif text-2xl font-semibold tracking-wide text-cocoa sm:text-4xl">
          Emerald palace
        </p>

        <p className="mt-2 text-base font-medium tracking-[0.15em] text-gold-deep sm:text-xl">
          kurukkol kunnu, Puthananathani Rd
        </p>

        <DateBlock time="11:00 AM" />
      </div>

      <Divider />
    </Card>
  </Section>
</div>

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Countdown />
        </div>
      </Section>

      <Section>
        <div className="mb-10 text-center">
          <h2 className="mt-2 font-script text-6xl text-cocoa sm:text-7xl">Save the Date</h2>
        </div>
        <Calendar />
      </Section>
<Section>
  <Card>
    <Label>WEDDING RECEPTION VENUE</Label>

    <p className="font-script text-5xl text-cocoa sm:text-6xl">
      Emerald Palace
    </p>

    <p className="mt-2 text-lg font-semibold tracking-[0.2em] text-cocoa">
      Kurukkol Kunnu
    </p>

{/* Venue Image */}
<div className="mt-8 overflow-hidden rounded-2xl border-2 border-gold shadow-lg">
  <img
    src={venuePhoto}
    alt="M M Palace, Kuttippala"
    className="h-64 w-full object-cover sm:h-80"
  />
</div>

    {/* Google Maps Button */}
    <a
      href={MAPS}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-3 rounded-full border border-gold bg-cocoa px-9 py-4 text-base font-bold tracking-[0.2em] text-cream shadow-lg transition hover:scale-105"
    >
      OPEN IN GOOGLE MAPS
    </a>
  </Card>
</Section>
      <Section>
        <Card className="px-20 py-20 sm:px-28 sm:py-28">
          <Flowers left={flower2b} right={flower8} />
<p className="font-arabic text-2xl font-extrabold leading-loose text-[#B88632] sm:text-3xl" dir="rtl">            بَارَكَ اللهُ لَكُماَ وَبَارَكَ عَلَيْكُماَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <Divider />
          <p className="italic text-lg text-cocoa">"May Allah bless you both, shower His blessings upon you, and unite you in goodness."</p>
        </Card>
      </Section>

<footer className="relative overflow-hidden px-6 pb-16 pt-40 text-center">
  <div
    className="absolute inset-0 bg-cover bg-bottom opacity-35"
    style={{ backgroundImage: `url(${castle})` }}
  />
<div className="relative mx-auto w-[min(92vw,430px)] px-6 py-8">
      <div className="relative">
        <div className="mx-auto h-px w-48 rule-gold sm:w-72" />

        <div className="mt-10 flex flex-col items-center px-5 text-center">
          <span className="font-serif text-m font-bold uppercase tracking-[0.28em] text-gold-deep sm:text-base">
            Crafted by
          </span>

          <span
            className="mt-3 font-script text-5xl leading-[1.15] gold-foil sm:text-6xl"
            style={{
              animation: "gold-sheen 9s ease-in-out infinite",
            }}
          >
            Aurelle Vows
          </span>

          <span className="mt-3 font-serif text-s font-semibold uppercase tracking-[0.2em] text-ink/80 sm:text-base">
            Bespoke Wedding Invitations
          </span>
        </div>
      </div>
    </div>

      </footer>
    </div>
  );
}


