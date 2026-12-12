import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { Button } from "@/components/ui/button";
import { remainingWeddingTime, weddingTime as WEDDING } from "@/lib/wedding-time";
import { celebrateOpening } from "@/lib/opening-celebration";
import { useEffect, useRef, useState, type ReactNode } from "react";
import castleAsset from "@/assets/portrait-match-castle-background.webp.asset.json";
const castle = castleAsset.url;
import flower2Asset from "@/assets/reference-floral-left.png.asset.json";
const flower2 = flower2Asset.url;
import flower2bAsset from "@/assets/reference-floral-right.png.asset.json";
const flower2b = flower2bAsset.url;
import flower8Asset from "@/assets/reference-floral-left.png.asset.json";
const flower8 = flower8Asset.url;
import songAsset from "@/assets/wedding-song.mp3.asset.json";
const song = songAsset.url;
import envelopeBackgroundAsset from "@/assets/portrait-match-envelope-background.webp.asset.json";
const envelopeBackground = envelopeBackgroundAsset.url;
import envelopeCoverAsset from "@/assets/portrait-match-envelope-cover.webp.asset.json";
const envelopeCover = envelopeCoverAsset.url;
import stringDecorationAsset from "@/assets/portrait-match-string-decoration.webp.asset.json";
const stringDecoration = stringDecorationAsset.url;
import weddingPhotoAsset from "@/assets/couple-mauve-olive.jpg.asset.json";
const weddingPhoto = weddingPhotoAsset.url;
export const Route = createFileRoute("/")({
head: () => ({
  meta: [
    {
      title: "Safvan & Minha | Together Forever",
    },
    {
      name: "description",
      content:
        "With the blessings of Allah and our families, we joyfully invite you to celebrate the beginning of our forever. Open our wedding invitation and share in our happiness.",
    },
    {
      property: "og:title",
      content: "Mohammed Safvan & Minha Fathima",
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
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Mohammed Safvan & Minha Fathima",
    },
    {
      name: "twitter:description",
      content: "Two hearts, one beautiful journey. Bismillah.",
    },
  ],
}),
  component: Index,
});

const MAPS = "https://maps.app.goo.gl/Tv9TN5FMH2zfWFrE9";

function Flowers({ left, right, faded }: { left: string; right: string; faded?: boolean }) {
  const o = faded ? "opacity-80" : "opacity-100";
  return (
    <>
      <img src={left} alt="" aria-hidden className={`pointer-events-none absolute -left-10 top-1/2 w-28 -translate-y-1/2 sway sm:-left-20 sm:w-44 ${o}`} />
      <img src={right} alt="" aria-hidden className={`pointer-events-none absolute -right-10 top-1/2 w-28 -translate-y-1/2 sway sm:-right-20 sm:w-44 ${o}`} />
    </>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-xl rounded-[2rem] border border-gold/60 bg-cream px-8 py-12 text-center invitation-panel sm:px-14 ${className}`}>
      <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold/40" />
      {children}
    </div>
  );
}

const Label = ({ children }: { children: ReactNode }) => (
  <p className="mb-6 text-xs font-semibold tracking-[0.4em] text-gold">{children}</p>
);
const Divider = () => <div className="mx-auto my-6 h-px w-24 bg-gold/60" />;

function DateBlock({ time }: { time: string }) {
  return (
    <div className="mt-4 flex items-center justify-center gap-5 text-cocoa">
      <div className="text-right text-sm tracking-[0.2em]"><div>AT {time}</div><div>SUNDAY</div></div>
      <div className="border-x border-gold/60 px-5 font-serif text-5xl">20</div>
      <div className="text-left text-sm tracking-[0.2em]"><div>DECEMBER</div><div>2026</div></div>
    </div>
  );
}

function Envelope({ onOpen, closing }: { onOpen: () => void; closing: boolean }) {
  return (
    <div className={`opening-screen fixed inset-0 z-50 flex items-center justify-center bg-envelope px-6 ${closing ? "env-out" : ""}`}>
      <Button variant="invitation" onClick={onOpen} aria-label="Open wedding invitation" className="group relative w-full max-w-sm rise">
        <Card className="opening-card py-16 transition-transform duration-500 group-hover:-translate-y-1">
          <Flowers left={flower2} right={flower2b} />
          <p className="text-xs font-semibold tracking-[0.4em] text-cocoa">TOGETHER WITH THEIR FAMILIES</p>
          <h1 className="gold-foil my-6 font-script text-6xl text-cocoa">Safvan &amp; Minha </h1>
          <p className="font-semibold tracking-[0.2em] text-cocoa">
   20 December 2026
</p>
          <Divider />
          <p className="font-serif text-xl font-medium italic text-cocoa">Cordially Invites</p>
          <p className="mt-8 animate-pulse text-sm font-semibold tracking-[0.3em] text-cocoa">TAP TO OPEN</p>
        </Card>
      </Button>
    </div>
  );
}


function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const d = remainingWeddingTime(now ?? WEDDING.getTime());

  const parts = [
    ["Days", Math.floor(d / 864e5)],
    ["Hours", Math.floor(d / 36e5) % 24],
    ["Minutes", Math.floor(d / 6e4) % 60],
    ["Seconds", Math.floor(d / 1e3) % 60],
  ] as const;

  return (
    <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-ornament/60 bg-parchment px-5 py-10 countdown-panel sm:px-10 sm:py-14">

      {/* Inner ornamental border */}
      <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-ornament/35" />
      <div className="relative z-10">

        <div className="mb-8 text-center">
          <p className="gold-accent font-script text-4xl text-ink sm:text-5xl">
            A Day to Remember
          </p>
        </div>

        {/* Countdown numbers */}
        <div className="grid grid-cols-4 gap-2 sm:gap-5">
          {parts.map(([label, value]) => (
            <div
              key={label}
              className="relative rounded-xl border border-ornament/55 bg-countdown px-1 py-5 text-center countdown-tile sm:py-7"
            >
              <div className="absolute inset-1 rounded-lg border border-ornament/30 sm:rounded-xl" />

              <div className="relative font-serif text-3xl text-ink tabular-nums sm:text-5xl">
                {now === null ? "--" : String(value).padStart(2, "0")}
              </div>

              <div className="relative mt-3 text-[8px] font-semibold tracking-[0.18em] text-gold-deep sm:text-xs sm:tracking-[0.25em]">
                {label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom ornament */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-ornament/50" />
          <span className="text-xl text-gold">✦</span>
          <div className="h-px w-12 bg-ornament/50" />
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
    <div className="calendar-panel relative mx-auto max-w-md rounded-[2rem] border border-gold/50 bg-cream px-6 py-10 text-center shadow-lg">
      <img
        src={flower2}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-12 -top-14 w-28 sway sm:-left-20 sm:w-40"
      />
      <img
        src={flower2b}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -bottom-14 -right-12 w-28 sway sm:-right-20 sm:w-40"
      />

      <p className="gold-accent font-script text-4xl text-cocoa">December</p>
      <p className="mb-6 tracking-[0.4em] text-gold">2026</p>

      <div className="grid grid-cols-7 gap-y-3 text-base text-cocoa">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} className="text-sm font-semibold text-gold">
            {d}
          </div>
        ))}

        {cells.map((c, i) => (
          <div key={i} className="relative flex h-10 items-center justify-center">
            {c === 20 ? (
              <span className="relative flex h-10 w-10 items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="absolute inset-0 h-full w-full fill-cocoa"
                >
                  <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4 6.4 4c2.4 0 4 1.4 5.6 3.3C13.6 5.4 15.2 4 17.6 4 21.7 4 23.6 8.4 22 11.7 19.5 16.4 12 21 12 21z" />
                </svg>
                <span className="relative -mt-1 font-semibold text-cream">
                  20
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
      <Button variant="music"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full music-control transition hover:scale-105 sm:bottom-8 sm:right-8"
      >
        {playing && <span className="absolute inset-0 animate-ping rounded-full border border-gold/50" />}
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-current"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" /></svg>
        )}
      </Button>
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
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const ceremonyRef = useRef<HTMLDivElement>(null);
  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (a.paused) { void a.play().then(() => setPlaying(true)).catch(() => {}); } else { a.pause(); setPlaying(false); }
  };
  const openInvite = () => {
  if (open) return;
  setOpen(true);
  void celebrateOpening();

  // Start music when the envelope is clicked
  const a = audio.current;
  if (a) {
    void a.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  }

  // Close the envelope after the animation
  setTimeout(() => {
    setGone(true);
  }, 1000);
};
return (
  <div className="invitation-page">
    {!gone && (
      <Envelope onOpen={openInvite} closing={open} />
    )}

    <MusicButton audio={audio} playing={playing} toggle={toggle} />

<header className="invitation-header relative flex flex-col items-center justify-center overflow-hidden px-6 py-12">

  {/* Background */}
  <div
    className="castle-backdrop absolute inset-0 bg-cover bg-bottom opacity-30"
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
        className="floating-photo absolute left-[12%] top-[18%] z-20 w-[79.5%]"
      >
<div className="aspect-[232/206] rotate-[3.92deg] border-[5px] border-photo bg-photo photo-frame">
  <img
    src={weddingPhoto}
    alt="Wedding photograph"
    className="portrait-image h-full w-full object-cover"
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
        className="absolute left-[72%] top-[64%] z-[35] w-[40%] object-contain"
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
    <div className="mt-16 text-center">
      <h1 className="gold-accent font-script text-5xl text-cocoa sm:text-7xl">
        Mohammed Safvan
      </h1>
      <p className="my-2 font-script text-4xl text-gold">&amp;</p>
      <h2 className="gold-accent font-script text-5xl text-cocoa sm:text-7xl">
        Minha Fathima
      </h2>
<p className="mt-5 text-xl font-bold tracking-[0.35em] text-ink sm:text-2xl">
  20 · 12 · 2026
</p>
    </div>
  </div>
</header>


<div ref={ceremonyRef}>
  <Section>
    <Card>
      <Flowers left={flower2} right={flower2b} />

    <h2 className="mt-2 mb-5 font-script text-5xl text-cocoa sm:mb-8 sm:text-7xl">
      Ceremony Info
    </h2>

    {/* Parents */}
    <div className="grid grid-cols-2 gap-3 text-sm font-semibold leading-relaxed text-ink sm:gap-4 sm:text-lg">
      <p>
        Mr. &amp; Mrs.<br />
        Moosakutty<br />
        Ummu Salma
      </p>
      <p>
        Mr. &amp; Mrs.<br />
        Mujeeb<br />
        Riyasa
      </p>
    </div>

    {/* Wedding message */}
    <p className="mt-6 text-base font-medium italic leading-relaxed text-ink sm:mt-10 sm:text-xl">
      Bismillah. A beautiful beginning, a blessed union
      <br />
      and a lifetime of love, Insha'Allah.
    </p>

    {/* Couple names */}
    <div className="mt-5 sm:mt-8">
      <p className="gold-accent font-script text-5xl text-cocoa sm:text-7xl">
        Mohammed Safvan
      </p>
      <p className="my-1 font-script text-3xl text-gold sm:text-4xl">
        &amp;
      </p>
      <p className="gold-accent font-script text-5xl text-cocoa sm:text-7xl">
        Minha Fathima
      </p>
    </div>

    <Divider />

    {/* Venue and ceremony */}
    <div className="mt-5 text-center sm:mt-6">
      <p className="font-serif text-xs font-semibold tracking-[0.35em] text-gold-deep sm:text-base sm:tracking-[0.4em]">
        WEDDING CEREMONY
      </p>

      <div className="mx-auto my-3 h-px w-16 bg-ornament sm:my-4 sm:w-20" />

      <p className="font-serif text-2xl font-semibold tracking-wide text-ink sm:text-4xl">
        M M Palace
      </p>

      <p className="mt-1 text-base font-medium tracking-[0.15em] text-gold-deep sm:mt-2 sm:text-xl sm:tracking-[0.18em]">
        KUTTIPPALA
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

    <p className="gold-accent font-script text-5xl text-cocoa sm:text-6xl">
      M M Palace
    </p>

    <p className="mt-2 text-lg font-semibold tracking-[0.2em] text-ink">
      Kuttippala
    </p>

    {/* Google Map */}
    <div className="mt-8 overflow-hidden rounded-2xl border-2 border-ornament shadow-lg">
      <iframe
        src="https://maps.google.com/maps?q=MM%20Palace%2C%20Kuttippala&t=&z=15&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="300"
        className="map-frame"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="MM Palace Kuttippala Google Map"
      />
    </div>

    <Button variant="directions" asChild><a
      href={MAPS}
      target="_blank"
      rel="noopener noreferrer"
      className="directions-control mt-6 shadow-lg transition hover:scale-105"
    >
      OPEN IN GOOGLE MAPS
    </a></Button>
  </Card>
</Section>

      <Section>
        <Card className="py-20 sm:py-28">
          <Flowers left={flower2} right={flower2b} faded />
          <p className="font-arabic text-2xl leading-loose text-cocoa sm:text-3xl" dir="rtl">
            بَارَكَ اللهُ لَكُماَ وَبَارَكَ عَلَيْكُماَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <Divider />
          <p className="italic text-lg text-cocoa">"May Allah bless you both, shower His blessings upon you, and unite you in goodness."</p>
        </Card>
      </Section>

<footer className="relative overflow-hidden px-6 pb-16 pt-40 text-center">
  <div
    className="castle-backdrop absolute inset-0 bg-cover bg-bottom opacity-35"
    style={{ backgroundImage: `url(${castle})` }}
  />
<div className="relative mx-auto w-[min(92vw,430px)] px-6 py-8">
      <div className="relative">
        <div className="mx-auto h-px w-48 rule-gold sm:w-72" />

        <div className="mt-10 flex flex-col items-center px-5 text-center">
          <span className="font-serif text-xs font-bold uppercase tracking-[0.28em] text-gold-deep sm:text-sm">
            Crafted by
          </span>

          <span
            className="gold-accent mt-3 font-script text-5xl leading-[1.15] text-gold sm:text-6xl"
          >
            Aurelle Vows
          </span>

          <span className="mt-3 font-serif text-xs font-semibold uppercase tracking-[0.2em] text-ink/80 sm:text-sm">
            Bespoke Wedding Invitations
          </span>
        </div>
      </div>
    </div>

      </footer>
    </div>
  );
}