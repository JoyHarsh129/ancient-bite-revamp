import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Flame,
  Menu,
  Minus,
  Music,
  Music2,
  MapPin,
  Navigation,
  Plus,
  Sparkles,
  VolumeX,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

import heroImage from "@/assets/rajasaurus-restaurant-hero-full.jpg";
import sanctuaryImage from "@/assets/rajasaurus-sanctuary.jpg";
import course1 from "@/assets/course-1.jpg.asset.json";
import course2 from "@/assets/course-2.jpg.asset.json";
import course3 from "@/assets/course-3.jpg.asset.json";
import course4 from "@/assets/course-4.jpg.asset.json";
import course5 from "@/assets/course-5.jpg.asset.json";
import course6 from "@/assets/course-6.jpg.asset.json";
import course7 from "@/assets/course-7.jpg.asset.json";
import course8 from "@/assets/course-8.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Ancient Bite | Prehistoric Dining in Gwalior" },
      {
        name: "description",
        content:
          "Enter The Ancient Bite, Gwalior’s immersive prehistoric fine-dining experience with volcanic cuisine and cinematic dining habitats.",
      },
      { property: "og:title", content: "The Ancient Bite — Prehistoric Dining in Gwalior" },
      {
        property: "og:description",
        content: "A 66-million-year culinary expedition through volcanic cuisine, fossil caverns, and Indian prehistoric theatre.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "The Ancient Bite",
          servesCuisine: "Prehistoric fine dining",
          address: { "@type": "PostalAddress", streetAddress: "Killa Road", addressLocality: "Gwalior", addressRegion: "Madhya Pradesh", postalCode: "474008", addressCountry: "IN" },
        }),
      },
    ],
  }),
  component: AncientBite,
});

type Category = "all" | "carnivore" | "seafood" | "herbivore" | "dessert" | "elixir";

const dishes = [
  { course: "01", price: "₹3,450", name: "Rajasaurus Prime Ribeye", description: "Smoked 48-hour prime cut, ember-charred jungle ramps, roasted bone marrow reduction, black mineral salt.", prep: "48H Slow Smoke", category: "carnivore" as Category, categoryLabel: "Apex Cuts & Grills", image: course1.url, notes: "Slow-smoked for 48 uninterrupted hours over petrified ironwood and charcoal basalt, then finished tableside with roasted bone marrow reduction.", pairing: "Grand Reserve Syrah / Peat-Smoked Highland Single Malt", tags: ["Chef Signature", "Gluten-Free", "Wood-Fired"] },
  { course: "02", price: "₹2,850", name: "Chambal Clay Lamb Shank", description: "16-hour ground pit lamb, wild banana leaf wrap, Chambal river silt crust, stone-ground prehistoric spices.", prep: "Clay Pit Bake", category: "carnivore" as Category, categoryLabel: "Apex Cuts & Grills", image: course2.url, notes: "Wrapped in wild banana leaf, sealed in Chambal river silt clay, and slow-baked in a ground pit until meltingly tender.", pairing: "Aged Cabernet Sauvignon / Spiced Amber Mead", tags: ["Clay-Baked", "Slow Pit Cooked"] },
  { course: "03", price: "₹2,450", name: "Gwalior River Trout", description: "Volcanic stone-seared river trout, wild citrus glaze, samphire coastal succulent greens, smoked caviar butter.", prep: "Volcanic Stone", category: "seafood" as Category, categoryLabel: "River & Aviary", image: course3.url, notes: "Fresh river trout seared skin-down over red-hot volcanic stones and glazed with a wild citrus marinade.", pairing: "Amber Chenin Blanc / Chilled Lemongrass Infusion", tags: ["Pescatarian", "Volcanic Sear"] },
  { course: "04", price: "₹1,250", name: "Amber Geode Meteor", description: "Dark chocolate lava sphere, translucent saffron amber caramel, volcanic berry coulis, 24k edible gold.", prep: "Meteor Reveal", category: "dessert" as Category, categoryLabel: "Sweet Extinction", image: course4.url, notes: "A fragile dark chocolate meteor shattered tableside to reveal saffron amber caramel and edible gold.", pairing: "Vintage Port / Amber Espresso Martini", tags: ["Vegetarian", "Table Theatre", "24K Gold"] },
  { course: "05", price: "₹1,850", name: "Vindhya Morel Braise", description: "Wild foraged morels, young jackfruit, fiddlehead ferns, black truffle potato velvet, smoked coriander oil.", prep: "Forest Forage", category: "herbivore" as Category, categoryLabel: "Vindhyan Harvest", image: course5.url, notes: "Wild-foraged morels and tender young jackfruit simmered with forest spices and silken black truffle potato velvet.", pairing: "Pinot Noir / Smoked Spiced Herbal Elixir", tags: ["Vegetarian", "Forest Foraged"] },
  { course: "06", price: "₹850", name: "Rajasaurus Venom", description: "Wild agave, charred pineapple shrub, dragonfruit velvet foam, rimmed in black volcanic mineral salt.", prep: "Smoked Elixir", category: "elixir" as Category, categoryLabel: "Primeval Elixirs", image: course6.url, notes: "Wild agave meets charred pineapple shrub beneath magenta dragonfruit velvet foam and a volcanic salt rim.", pairing: "Smoking dry ice geyser presentation", tags: ["Signature Drink", "Smoked", "Spicy"] },
  { course: "07", price: "₹6,800", name: "Maharaja's Tomahawk", description: "45-day Himalayan salt dry-aged 42oz tomahawk carved tableside over volcanic magma stones. Feeds 2-3.", prep: "Volcanic Sear", category: "carnivore" as Category, categoryLabel: "Apex Cuts & Grills", image: course7.url, notes: "A 42-ounce bone-in tomahawk dry-aged in a Himalayan fossil salt cavern and carved tableside.", pairing: "Reserve Cabernet Sauvignon / Smoked Oak Barrel Vintage", tags: ["Feast for 2–3", "45-Day Dry-Aged"] },
  { course: "08", price: "₹1,950", name: "Archaeopteryx Quail Nest", description: "Golden crisp filament nest, 64°C slow-poached quail egg, Imperial caviar, smoked parsnip velvet.", prep: "Caviar Nest", category: "seafood" as Category, categoryLabel: "River & Aviary", image: course8.url, notes: "A crisp golden filament nest cradling a 64°C heritage quail egg, Imperial caviar, and smoked parsnip velvet.", pairing: "Prestige Cuvée Champagne", tags: ["Imperial Caviar", "Michelin Technique"] },
];

const filters: { value: Category; label: string }[] = [
  { value: "all", label: "All Courses" }, { value: "carnivore", label: "Apex Cuts & Grills" },
  { value: "seafood", label: "River & Aviary" }, { value: "herbivore", label: "Vindhyan Harvest" },
  { value: "dessert", label: "Sweet Extinction" }, { value: "elixir", label: "Primeval Elixirs" },
];

const habitats: Array<[string, string, string]> = [
  ["Rajasaurus Sandstone Cavern", "Dine within inches of our life-sized Rajasaurus enclosure behind floor-to-ceiling acoustic glass.", "INTENSITY: HIGH · 40 SEATS"],
  ["Chambal Pterosaur Canopy", "Suspended above the valley floor amid lush mist and the silhouettes of gliding Pteranodons.", "ATMOSPHERIC · 28 SEATS"],
  ["The Gwalior Fossil Vault", "An intimate enclave encased in raw amber monoliths with private chef and sommelier service.", "VIP PRIVATE · 12 SEATS"],
];

function Paw({ className = "" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M12 2c-1 0-1.5 3-1.5 7 0 2-.2 3.5-1 4.5-1-1.5-2.5-5.5-3.8-6.8-1-1-2-.8-2.3 0-.5 1 .8 5.2 2.2 8 .6 1.2 1 2.5.3 3.8-1.2-1.2-3.8-3.5-5-4-1-.5-1.8 0-1.8 1 0 1.2 3 4.8 5.5 7 2.2 2 3.2 3.5 3.2 6 0 1.8 1.2 3.2 3.2 3.2s3.2-1.4 3.2-3.2c0-2.5 1-4 3.2-6 2.5-2.2 5.5-5.8 5.5-7 0-1-.8-1.5-1.8-1-1.2.5-3.8 2.8-5 4-.7-1.3-.3-2.6.3-3.8 1.4-2.8 2.7-7 2.2-8-.3-.8-1.3-1-2.3 0-1.3 1.3-2.8 5.3-3.8 6.8-.8-1-1-2.5-1-4.5C13.5 5 13 2 12 2z" /></svg>;
}

function AncientBite() {
  const [navOpen, setNavOpen] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);
  const [category, setCategory] = useState<Category>("all");
  const [selectedDish, setSelectedDish] = useState<(typeof dishes)[number] | null>(null);
  const [partySize, setPartySize] = useState(2);
  const [confirmation, setConfirmation] = useState<{ name: string; details: string; code: string } | null>(null);
  const [newsletter, setNewsletter] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const audioRef = useRef<{ context: AudioContext; gain: GainNode; sources: AudioScheduledSourceNode[] } | null>(null);

  const visibleDishes = useMemo(() => category === "all" ? dishes : dishes.filter((dish) => dish.category === category), [category]);

  useEffect(() => {
    const update = () => {
      const delta = Math.max(0, new Date("2026-10-24T17:30:00+05:30").getTime() - Date.now());
      setCountdown({ days: Math.floor(delta / 86400000), hours: Math.floor(delta / 3600000) % 24, minutes: Math.floor(delta / 60000) % 60, seconds: Math.floor(delta / 1000) % 60 });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      if (cursorRef.current && cursorOn) cursorRef.current.style.transform = `translate3d(${event.clientX - 16}px, ${event.clientY - 16}px, 0) rotate(-18deg)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorOn]);

  useEffect(() => {
    document.body.style.overflow = selectedDish || confirmation ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedDish, confirmation]);

  useEffect(() => {
    setMusicOn(window.localStorage.getItem("ancient-bite-ambience") === "on");
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".reveal-section"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: "0px 0px -8%" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => heroRef.current?.style.setProperty("--hero-scroll", `${Math.min(window.scrollY * 0.08, 38)}px`);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const stopAmbience = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const now = audio.context.currentTime;
    audio.gain.gain.cancelScheduledValues(now);
    audio.gain.gain.setValueAtTime(audio.gain.gain.value, now);
    audio.gain.gain.linearRampToValueAtTime(0, now + 1.4);
    window.setTimeout(() => {
      audio.sources.forEach((source) => { try { source.stop(); } catch { /* already stopped */ } });
      void audio.context.close();
      if (audioRef.current === audio) audioRef.current = null;
    }, 1500);
  };

  const startAmbience = () => {
    if (audioRef.current) return;
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(0.055, context.currentTime + 2.2);
    filter.type = "lowpass";
    filter.frequency.value = 760;
    filter.Q.value = 0.7;
    filter.connect(gain).connect(context.destination);
    const sources: AudioScheduledSourceNode[] = [];
    [55, 82.4, 110].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const level = context.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 4 - 3;
      level.gain.value = index === 0 ? 0.5 : 0.18;
      oscillator.connect(level).connect(filter);
      oscillator.start();
      sources.push(oscillator);
    });
    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index += 1) data[index] = (Math.random() * 2 - 1) * 0.12;
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    noise.connect(filter);
    noise.start();
    sources.push(noise);
    audioRef.current = { context, gain, sources };
  };

  const toggleMusic = () => {
    setMusicOn((value) => {
      const next = !value;
      window.localStorage.setItem("ancient-bite-ambience", next ? "on" : "off");
      if (next) startAmbience(); else stopAmbience();
      return next;
    });
  };

  useEffect(() => {
    if (!musicOn || audioRef.current) return;
    const resume = () => {
      startAmbience();
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
    window.addEventListener("pointerdown", resume, { once: true });
    window.addEventListener("keydown", resume, { once: true });
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
  }, [musicOn]);

  useEffect(() => () => stopAmbience(), []);

  const tremor = () => {
    document.getElementById("ancient-app")?.classList.add("is-trembling");
    window.setTimeout(() => document.getElementById("ancient-app")?.classList.remove("is-trembling"), 520);
  };

  const submitReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "Explorer");
    const details = `${String(data.get("date"))} · ${String(data.get("time"))} · ${partySize} explorers · ${String(data.get("habitat"))}`;
    tremor();
    setConfirmation({ name, details, code: `AB-GWL-${Math.random().toString(36).slice(2, 8).toUpperCase()}` });
  };

  return (
    <div id="ancient-app" className="ancient-site min-h-screen overflow-x-hidden bg-background text-foreground">
      {cursorOn && <div ref={cursorRef} className="dino-cursor hidden md:block"><Paw className="h-8 w-8" /></div>}

      <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-border bg-background/92 backdrop-blur-xl">
        <div className="mx-auto grid h-[4.5rem] max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#hero" className="flex min-w-0 items-center gap-3" aria-label="The Ancient Bite home">
            <span className="grid h-9 w-9 shrink-0 place-items-center text-primary"><Paw className="h-5 w-5" /></span>
            <strong className="block truncate font-display text-xs font-black uppercase text-foreground sm:text-sm">The Ancient Bite</strong>
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            <a href="#menu" className="nav-link text-[0.68rem] font-semibold uppercase text-muted-foreground">Menu</a>
            <a href="#story" className="nav-link text-[0.68rem] font-semibold uppercase text-muted-foreground">The World</a>
            <a href="#experience" className="nav-link text-[0.68rem] font-semibold uppercase text-muted-foreground">Visit</a>
            <a href="#reserve" className="hero-reserve">Reserve</a>
          </nav>
          <button type="button" onClick={() => setNavOpen((value) => !value)} className="icon-control sm:hidden" aria-label="Toggle navigation">{navOpen ? <X /> : <Menu />}</button>
        </div>
        {navOpen && <nav className="border-t border-border bg-background px-5 py-5 sm:hidden">{[["menu", "Menu"], ["story", "The World"], ["experience", "Visit"], ["reserve", "Reserve"]].map(([item, label]) => <a key={item} href={`#${item}`} onClick={() => setNavOpen(false)} className="block border-b border-border/60 py-3 font-display text-sm uppercase text-foreground">{label}</a>)}</nav>}
      </header>

      <main>
        <section ref={heroRef} id="hero" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--hero-x", `${((event.clientX - rect.left) / rect.width - 0.5) * 12}px`); event.currentTarget.style.setProperty("--hero-y", `${((event.clientY - rect.top) / rect.height - 0.5) * 8}px`); }} className="hero-section relative flex min-h-[min(940px,100svh)] items-center overflow-hidden pt-[4.5rem]">
          <div className="hero-scene absolute inset-0"><img src={heroImage} width={1600} height={900} fetchPriority="high" alt="A fully framed, gentle Rajasaurus beside a fire-lit prehistoric jungle restaurant" className="hero-dinosaur h-full w-full" /></div>
          <div className="hero-canopy absolute inset-0" aria-hidden="true" />
          <div className="hero-shade absolute inset-0" />
          <div className="hero-mist absolute inset-x-0 bottom-0 h-2/5" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-3xl text-center lg:text-left">
              <div className="hero-awakening mb-5 inline-flex items-center gap-2 text-[0.62rem] font-bold uppercase text-primary"><Flame size={13} /> Awakening in Gwalior · 12 Dec 2026</div>
              <h1 className="hero-title font-display text-5xl font-black uppercase leading-[0.9] text-foreground sm:text-7xl md:text-8xl lg:text-9xl">The Ancient<br /><span className="hero-title-outline">Bite</span></h1>
              <p className="mt-7 font-display text-sm font-semibold uppercase text-foreground sm:text-lg">Dinner in the cradle of time.</p>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:mx-0">A fire-lit passage into a world where primal instinct meets modern ritual.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"><a href="#reserve" className="primary-cta justify-center">Reserve Your Table <ArrowRight size={16} /></a><a href="#menu" className="secondary-cta justify-center">Explore the Menu</a></div>
            </div>
          </div>
          <a href="#story" aria-label="Continue to our story" className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-primary"><ArrowDown className="animate-bounce" /></a>
        </section>

        <section id="story" className="reveal-section fossil-section border-y border-border py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Geological Discovery · Gwalior" title="A Subterranean Epoch," accent="Awakened in Gwalior" align="left" />
            <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.35fr_.85fr]">
              <div className="space-y-4">
                {[
                  ["01", "The Ancient Chambal & Vindhyan Beds", "Beneath Gwalior’s red sandstone escarpments lies India’s Cretaceous history — petrified forests, amber resins, and the realm of Rajasaurus narmadensis."],
                  ["02", "Dining Inside Prehistoric Bio-Chambers", "Guests dine within acoustic glass sanctuaries surrounded by fossil excavations, ancient cycads, and life-like theropods."],
                  ["03", "Royal Paleo-Molecular Gastronomy", "Each course channels primal techniques: ironwood smoke, Chambal river clay, volcanic basalt, and indigenous botanical amber."],
                ].map(([number, title, copy]) => <article key={number} className="story-row border-l-2 border-primary px-5 py-4 sm:px-7"><div className="mb-2 flex items-center gap-3"><span className="text-xs font-bold text-primary">{number}.</span><h3 className="font-display text-lg font-bold text-foreground sm:text-xl">{title}</h3></div><p className="text-sm leading-7 text-muted-foreground">{copy}</p></article>)}
              </div>
              <aside className="specimen-panel border border-primary/30 p-6 sm:p-8">
                <div className="flex items-start justify-between border-b border-border pb-5"><div><p className="eyebrow">Specimen Archive · 01</p><h3 className="mt-1 font-display text-xl font-bold">Rajasaurus Sanctuary</h3></div><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary/40 text-primary"><Sparkles size={19} /></span></div>
                <dl className="my-6 space-y-4 text-sm">{[["Formation", "Gwalior Sandstone"], ["Classification", "Haute Paleo"], ["Atmosphere", "Mesozoic Flora"], ["Climate", "Geothermal 21°C"]].map(([a,b]) => <div key={a} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-border/70 pb-3"><dt className="min-w-0 text-muted-foreground">{a}</dt><dd className="shrink-0 text-right font-semibold text-primary">{b}</dd></div>)}</dl>
                <div className="habitat-window relative h-52 overflow-hidden border border-border"><img src={sanctuaryImage} width={1600} height={900} loading="lazy" alt="A gentle Rajasaurus in a sunlit prehistoric Indian sanctuary" className="sanctuary-image h-full w-full object-cover" /><div className="sanctuary-shade absolute inset-0" /><div className="absolute inset-x-0 bottom-0 p-4 text-center"><p className="eyebrow text-primary">Live Habitat · Rajasaurus Enclosure</p></div></div>
                <button type="button" onClick={tremor} className="secondary-cta mt-5 w-full justify-center"><Flame size={16} /> Trigger Cavern Ground Tremor</button>
              </aside>
            </div>
          </div>
        </section>

        <section id="menu" className="reveal-section bg-background py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Haute Paleo-Gastronomy in Gwalior" title="The Prehistoric" accent="Menu" />
            <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2" role="group" aria-label="Filter menu">{filters.map((filter) => <button type="button" key={filter.value} onClick={() => setCategory(filter.value)} className={`filter-control ${category === filter.value ? "is-active" : ""}`}>{filter.label}</button>)}</div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleDishes.map((dish) => <article key={dish.course} className="menu-card group flex min-h-[470px] flex-col overflow-hidden border border-border bg-card">
                <button type="button" onClick={() => setSelectedDish(dish)} className="block w-full overflow-hidden text-left" aria-label={`Inspect ${dish.name}`}><img src={dish.image} width={900} height={675} loading="lazy" alt={dish.name} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></button>
                <div className="flex flex-1 flex-col p-5"><div className="flex items-start justify-between gap-3"><span className="eyebrow">Course · {dish.course}</span><strong className="shrink-0 font-display text-lg text-primary">{dish.price}</strong></div><h3 className="mt-3 font-display text-xl font-bold leading-tight text-foreground">{dish.name}</h3><p className="mt-3 flex-1 text-xs leading-6 text-muted-foreground">{dish.description}</p><div className="mt-5 flex items-center justify-between border-t border-border pt-4"><span className="text-[0.65rem] font-bold uppercase text-primary">{dish.prep}</span><button type="button" onClick={() => setSelectedDish(dish)} className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">Inspect <ChevronRight size={14} /></button></div></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="experience" className="reveal-section border-y border-border bg-secondary py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Biosphere Enclosures · Gwalior" title="Three Primeval" accent="Chambers" /><div className="mt-12 grid gap-5 md:grid-cols-3">{habitats.map(([name, copy, detail], index) => <article key={name} className="habitat-card border border-border p-7"><span className="grid h-11 w-11 place-items-center border border-primary/30 text-primary">{index === 1 ? <Music2 size={20} /> : index === 2 ? <Sparkles size={20} /> : <Paw className="h-5 w-5" />}</span><h3 className="mt-6 font-display text-2xl font-bold">{name}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{copy}</p><p className="mt-7 border-t border-border pt-4 text-[0.66rem] font-bold text-primary">{detail}</p></article>)}</div></div>
        </section>

        <section id="reserve" className="reveal-section reservation-section py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHeading eyebrow="T-Minus to Mass Awakening" title="Grand Opening" accent="Countdown" />
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">{Object.entries(countdown).map(([label, value]) => <div key={label} className="count-tile border border-reservation-accent/35 p-4 text-center sm:p-6"><strong className="block font-reservation text-4xl text-reservation-accent sm:text-5xl">{String(value).padStart(2, "0")}</strong><span className="mt-2 block text-[0.62rem] uppercase text-reservation-muted">{label}</span></div>)}</div>
            <p className="mt-4 text-center text-[0.65rem] uppercase text-reservation-muted">October 24, 2026 · Initial Seating Commences in Gwalior</p>

            <div className="reservation-window mt-14 border border-reservation-accent/45 p-5 sm:p-10">
              <div className="border-b border-reservation-border pb-6"><p className="reservation-kicker">Private dining request</p><h2 className="font-reservation text-3xl text-reservation-foreground sm:text-4xl">Request Your Dining Expedition</h2><p className="mt-2 text-sm text-reservation-muted">Reservations are limited to 80 guests per evening.</p></div>
              <form onSubmit={submitReservation} className="mt-7 space-y-6">
                <div className="grid gap-5 sm:grid-cols-2"><FormField label="Expedition Leader Name"><input name="name" required placeholder="e.g., Dr. Rajesh Sharma" className="reservation-input" /></FormField><FormField label="Encrypted Dispatch Email"><input name="email" type="email" required placeholder="rajesh@paleo-india.org" className="reservation-input" /></FormField></div>
                <div className="grid gap-5 sm:grid-cols-3"><FormField label="Expedition Date"><input name="date" type="date" required defaultValue="2026-10-25" min="2026-10-24" className="reservation-input" /></FormField><FormField label="Feeding Seating Slot"><select name="time" defaultValue="19:30 PM — Nocturnal Feeding" className="reservation-input"><option>17:30 PM — Sunset Roar</option><option>19:30 PM — Nocturnal Feeding</option><option>21:30 PM — Primeval Dusk</option></select></FormField><FormField label="Expedition Size"><div className="party-control reservation-input grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 p-1.5"><button type="button" onClick={() => setPartySize((value) => Math.max(1, value - 1))} className="reservation-icon" aria-label="Remove guest"><Minus size={15} /></button><span className="min-w-0 text-center text-sm">{partySize} Explorers</span><button type="button" onClick={() => setPartySize((value) => Math.min(12, value + 1))} className="reservation-icon" aria-label="Add guest"><Plus size={15} /></button></div></FormField></div>
                <fieldset><legend className="reservation-label">Chamber Habitat Preference</legend><div className="mt-3 grid gap-3 sm:grid-cols-3">{habitats.map(([name], index) => <label key={name} className="habitat-choice"><input type="radio" name="habitat" value={name} defaultChecked={index === 0} /><span><strong>{name.replace(" Sandstone", "").replace("The ", "")}</strong><small>{index === 0 ? "Direct apex enclosure view" : index === 1 ? "Elevated mist terrace" : "Private amber enclave"}</small></span></label>)}</div></fieldset>
                <label className="flex items-start gap-3 border border-reservation-border bg-reservation-input p-4 text-sm text-reservation-muted"><input type="checkbox" defaultChecked className="mt-0.5 accent-reservation-accent" /><span>Include Rare Grand Reserve & Amber Nectar Pairing (+ ₹1,800/guest)</span></label>
                <div className="text-center"><button type="submit" className="reservation-submit"><Paw className="h-5 w-5" /> Confirm Primeval Expedition</button><p className="mt-3 text-[0.68rem] text-reservation-muted">No deposit required until table clearance is verified.</p></div>
              </form>
            </div>
            <div className="visit-panel mt-8 grid overflow-hidden border border-reservation-border md:grid-cols-[1fr_1.1fr]">
              <div className="p-6 sm:p-8"><p className="reservation-kicker">Visit the Sanctuary</p><h2 className="mt-1 font-reservation text-3xl text-reservation-foreground">Killa Road, Gwalior</h2><p className="mt-3 flex items-start gap-2 text-sm leading-6 text-reservation-muted"><MapPin className="mt-0.5 shrink-0 text-reservation-accent" size={17} />Killa Road, Gwalior, Madhya Pradesh, 474008</p><a href="https://www.google.com/maps/dir/?api=1&destination=Killa%20Road%2C%20Gwalior%2C%20Madhya%20Pradesh%2C%20474008" target="_blank" rel="noreferrer" className="reservation-submit mt-6"><Navigation size={16} /> Get Directions</a></div>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Killa%20Road%2C%20Gwalior%2C%20Madhya%20Pradesh%2C%20474008" target="_blank" rel="noreferrer" className="map-placeholder relative min-h-56 border-t border-reservation-border md:border-l md:border-t-0" aria-label="Open directions to The Ancient Bite"><span className="map-route" aria-hidden="true" /><span className="map-pin grid h-12 w-12 place-items-center rounded-full border border-reservation-accent bg-reservation text-reservation-accent"><MapPin size={22} /></span><span className="absolute bottom-4 left-4 text-[0.62rem] font-bold uppercase text-reservation-muted">Killa Road · Gwalior Fort approach</span></a>
            </div>
          </div>
        </section>
      </main>

      <button type="button" onClick={toggleMusic} className={`ambience-toggle ${musicOn ? "is-on" : ""}`} aria-pressed={musicOn} aria-label={musicOn ? "Turn sanctuary ambience off" : "Turn sanctuary ambience on"} title={musicOn ? "Ambience on" : "Ambience off"}>{musicOn ? <Music size={18} /> : <VolumeX size={18} />}<span>{musicOn ? "Ambience on" : "Ambience off"}</span></button>

      <footer className="border-t border-border bg-background py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="footprint-trail mb-12 flex justify-around border-y border-border py-5 text-primary/50">{Array.from({ length: 6 }).map((_, index) => <Paw key={index} className={`h-6 w-6 ${index % 2 ? "-rotate-12" : "rotate-12"}`} />)}</div><div className="grid gap-10 md:grid-cols-4"><div><h2 className="font-display text-lg font-black">THE ANCIENT BITE</h2><p className="mt-3 text-xs leading-6 text-muted-foreground">A prehistoric dining theatre in Gwalior’s sandstone escarpments.</p></div><div><h3 className="footer-title">Sanctuary Hours</h3><p className="footer-copy">Tue–Thu · 17:30–23:30<br />Fri–Sat · 17:00–01:00<br />Sun · 16:30–23:00</p></div><div><h3 className="footer-title">The Explorer's Guild</h3><form onSubmit={(e) => { e.preventDefault(); setNewsletter(true); }} className="mt-3 flex"><input required type="email" aria-label="Email address" placeholder="explorer@ancientbite.in" className="min-w-0 flex-1 border border-border bg-card px-3 py-2 text-xs outline-none focus:border-primary" /><button className="bg-primary px-4 text-xs font-bold text-primary-foreground">Join</button></form>{newsletter && <p className="mt-2 text-xs text-primary">Transmission received.</p>}</div><div><h3 className="footer-title">Gwalior Coordinates</h3><p className="footer-copy">26°13'47.3&quot;N 78°10'24.2&quot;E<br />Madhya Pradesh, India</p></div></div><div className="mt-12 border-t border-border pt-7 text-xs text-muted-foreground">© 2026 The Ancient Bite Hospitality Group.</div></div></footer>

      {selectedDish && <Modal onClose={() => setSelectedDish(null)}><img src={selectedDish.image} width={900} height={675} alt={selectedDish.name} className="aspect-[16/8] w-full object-cover" /><div className="p-5 sm:p-7"><p className="eyebrow">{selectedDish.categoryLabel} · Course {selectedDish.course}</p><div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border pb-4"><h2 className="min-w-0 font-display text-2xl font-black sm:text-3xl">{selectedDish.name}</h2><strong className="shrink-0 font-display text-xl text-primary">{selectedDish.price}</strong></div><p className="mt-4 text-sm leading-7 text-muted-foreground">{selectedDish.description}</p><div className="mt-5 border border-primary/20 bg-secondary p-4"><h3 className="text-xs font-bold uppercase text-primary">Culinary Paleontology Note</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">{selectedDish.notes}</p></div><p className="mt-4 text-xs"><strong className="text-primary">Sommelier Pairing:</strong> {selectedDish.pairing}</p><div className="mt-4 flex flex-wrap gap-2">{selectedDish.tags.map((tag) => <span key={tag} className="border border-border px-2 py-1 text-[0.62rem] uppercase text-muted-foreground">{tag}</span>)}</div><a href="#reserve" onClick={() => setSelectedDish(null)} className="primary-cta mt-6 w-full justify-center">Reserve with this course</a></div></Modal>}
      {confirmation && <Modal onClose={() => setConfirmation(null)} reservation><div className="p-6 text-center sm:p-9"><span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-reservation-accent bg-reservation-input text-reservation-accent"><Check size={30} /></span><p className="reservation-kicker mt-5">Gwalior Sanctuary Access Permit Granted</p><h2 className="font-reservation text-3xl text-reservation-foreground">Expedition Confirmed</h2><p className="mt-3 text-sm text-reservation-muted">Welcome, <strong className="text-reservation-accent">{confirmation.name}</strong>. Your reservation has been registered.</p><div className="mt-6 border border-reservation-border bg-reservation-input p-4 text-left text-sm"><p className="reservation-label">Permit ID</p><strong className="text-reservation-accent">{confirmation.code}</strong><p className="reservation-label mt-4">Expedition Schedule</p><p className="text-reservation-foreground">{confirmation.details}</p></div><button type="button" onClick={() => setConfirmation(null)} className="reservation-submit mt-6 w-full justify-center">Acknowledge & Return</button></div></Modal>}
    </div>
  );
}

function SectionHeading({ eyebrow, title, accent, align = "center" }: { eyebrow: string; title: string; accent: string; align?: "left" | "center" }) {
  return <header className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-4xl text-left"}><p className="eyebrow">{eyebrow}</p><h2 className="mt-2 font-display text-4xl font-black uppercase leading-tight text-foreground sm:text-5xl md:text-6xl">{title}<br /><span className="text-primary">{accent}</span></h2></header>;
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="reservation-label">{label} *</span><span className="mt-2 block">{children}</span></label>;
}

function Modal({ children, onClose, reservation = false }: { children: React.ReactNode; onClose: () => void; reservation?: boolean }) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);
  return <div className={`fixed inset-0 z-50 grid place-items-center overflow-y-auto p-3 sm:p-6 ${reservation ? "reservation-theme" : ""}`} role="dialog" aria-modal="true"><button type="button" aria-label="Close window" className="absolute inset-0 bg-background/90 backdrop-blur-md" onClick={onClose} /><div className={`relative my-auto max-h-[calc(100svh-1.5rem)] w-full max-w-2xl overflow-y-auto border ${reservation ? "border-reservation-accent/50 bg-reservation" : "border-primary/40 bg-card"}`}><button type="button" onClick={onClose} className={`absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center border backdrop-blur-md ${reservation ? "border-reservation-border bg-reservation text-reservation-accent" : "border-border bg-background/80 text-primary"}`} aria-label="Close window"><X size={18} /></button>{children}</div></div>;
}