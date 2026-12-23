import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  Compass,
  Home,
  MapPin,
  Plane,
  Ship,
  Sparkles,
  Train,
  Users,
} from "lucide-react";

import { useCurrency } from "@/context/CurrencyContext";
import singaporeCruiseHdPic from "@/assets/singapore-cruise/singapore-gardens-twilight-hd.jpg";
import japanHeroPic from "@/assets/japan/hero-1.jpg";
import europeHeroHdPic from "@/assets/europe/europe-eiffel-blossom-hd.jpg";

export interface SignaturePackage {
  id: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  badge: string;
  duration: string;
  priceInr: number;
  goingCount: number;
  image: string;
  cardImage: string;
  detailsUrl: string;
  icon: "ship" | "train" | "compass";
  highlights: string[];
  departureHint: string;
}

export const SIGNATURE_PACKAGES: SignaturePackage[] = [
  {
    id: "singapore-genting-dream-cruise",
    shortTitle: "Singapore + Cruise",
    title: "Singapore + Genting Dream Cruise",
    subtitle: "4 Nights Singapore 4★ Hotel + 2 Nights Luxury Ocean Cruise",
    badge: "Cruise & City Flagship",
    duration: "7 Days / 6 Nights",
    priceInr: 124000,
    goingCount: 31,
    image: singaporeCruiseHdPic,
    cardImage: singaporeCruiseHdPic,
    detailsUrl: "/singapore-cruise-itinerary",
    icon: "ship",
    highlights: [
      "Return Flights & Singapore Visa",
      "2 Nights Onboard Genting Dream Cruise",
      "Universal Studios & Sentosa Cable Car",
      "Night Safari, Gardens & MBS SkyPark",
    ],
    departureHint: "24.01.2027",
  },
  {
    id: "wonders-of-japan",
    shortTitle: "Japan, Tokyo & Fuji",
    title: "Wonders of Japan Experience",
    subtitle: "Tokyo Skytree, Mt. Fuji, Shinkansen Bullet Train & Kyoto",
    badge: "Cultural & Scenic Special",
    duration: "7 Days / 6 Nights",
    priceInr: 149999,
    goingCount: 27,
    image: japanHeroPic,
    cardImage: japanHeroPic,
    detailsUrl: "/japan-itinerary",
    icon: "train",
    highlights: [
      "Return Flights & 4★ Hotels (Tokyo + Kyoto)",
      "JR Shinkansen Bullet Train Experience",
      "Mt. Fuji 5th Station & Lake Ashi Cruise",
      "Fushimi Inari Shrine & Bamboo Grove",
    ],
    departureHint: "18.02.2027",
  },
  {
    id: "europe-paris-swiss-alps",
    shortTitle: "Europe & Swiss Alps",
    title: "Paris & Swiss Alps Special",
    subtitle: "Paris Eiffel Summit, Disneyland & Snowy Swiss Peaks",
    badge: "Grand Europe Tour",
    duration: "7 Days / 6 Nights",
    priceInr: 119999,
    goingCount: 24,
    image: europeHeroHdPic,
    cardImage: europeHeroHdPic,
    detailsUrl: "/europe-itinerary",
    icon: "compass",
    highlights: [
      "Return Flights & 4★ Paris + Swiss Stays",
      "Eiffel Tower Summit Lift & Seine Cruise",
      "Disneyland Paris & TGV High-Speed Rail",
      "Mount Titlis Rotair & Lindt Museum",
    ],
    departureHint: "15.03.2027",
  },
];

interface DeepJourneysHeroProps {
  onSelectCategory?: (categoryTab: string) => void;
  onPlanTripClick: (packageTitle?: string) => void;
}

export function DeepJourneysHero({ onSelectCategory, onPlanTripClick }: DeepJourneysHeroProps) {
  const { formatPrice } = useCurrency();
  const [activeIndex, setActiveIndex] = useState(0);
  const [checkInDate, setCheckInDate] = useState("24.01.2027");
  const [guests, setGuests] = useState("3 adults");

  const activePkg = SIGNATURE_PACKAGES[activeIndex] ?? SIGNATURE_PACKAGES[0]!;

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCycleNext = () => {
    const next = (activeIndex + 1) % SIGNATURE_PACKAGES.length;
    setActiveIndex(next);
    const nextPkg = SIGNATURE_PACKAGES[next];
    if (nextPkg) {
      setCheckInDate(nextPkg.departureHint);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleExploreCta = () => {
    navigateTo(activePkg.detailsUrl);
  };

  return (
    <div className="w-full font-outfit">
      {/* =================================================================== */}
      {/* TOP DRIBBBLE-INSPIRED HERO STAGE IN SFM NAVY, CREAM & AMBER PALETTE */}
      {/* =================================================================== */}
      <section className="relative -mt-20 sm:-mt-24 pt-24 sm:pt-28 pb-8 sm:pb-14 px-3 sm:px-6 lg:px-10 bg-gradient-to-br from-[#fef9ec] via-[#fffdf8] to-[#faefd4] overflow-hidden">
        {/* Soft Ambient Golden-Cream Highlights matching Navbar */}
        <div className="absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-amber-300/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 sm:w-[28rem] h-72 sm:h-[28rem] bg-amber-200/35 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1360px] mx-auto rounded-[20px] sm:rounded-[26px] overflow-hidden shadow-[0_32px_85px_-20px_rgba(15,23,42,0.45)] bg-gradient-to-br from-[#070d1f] via-[#0b132b] to-[#231204] border border-amber-400/25 lg:min-h-[650px] flex flex-col justify-between">
          {/* --------------------------------------------------------------- */}
          {/* RIGHT PANEL SCENIC PHOTOGRAPHY (Crossfades with Selected Package)*/}
          {/* --------------------------------------------------------------- */}
          <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] h-56 sm:h-72 lg:h-auto overflow-hidden">
            {SIGNATURE_PACKAGES.map((pkg, idx) => (
              <img
                key={pkg.id}
                src={pkg.image}
                alt={pkg.title}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${
                  idx === activeIndex
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-105 pointer-events-none"
                }`}
              />
            ))}
            {/* Atmospheric readability gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-transparent to-slate-950/45 pointer-events-none" />
            <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0b132b]/50 to-transparent pointer-events-none" />

            {/* Active Spotlight Pill inside Right Hero Scene */}
            <div className="absolute top-3 right-3 sm:top-6 lg:top-20 sm:right-8 z-20 flex flex-col items-end gap-2 max-w-[calc(100%-1.5rem)]">
              <button
                type="button"
                onClick={() => navigateTo(activePkg.detailsUrl)}
                className="group bg-white/95 hover:bg-white backdrop-blur-md text-slate-900 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl shadow-lg border border-amber-200/80 flex items-center gap-2 sm:gap-2.5 text-left transition-all cursor-pointer max-w-full"
              >
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <div className="min-w-0">
                  <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-amber-700 truncate">
                    Spotlight · {activePkg.duration}
                  </span>
                  <span className="block text-[11px] sm:text-sm font-extrabold text-slate-900 group-hover:text-amber-700 truncate">
                    {activePkg.shortTitle} · {formatPrice(activePkg.priceInr)}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </button>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* LAYERED ORGANIC CHAMPAGNE-GOLD WAVE DIVIDER                     */}
          {/* --------------------------------------------------------------- */}
          <div className="hidden lg:block absolute inset-y-0 left-[40%] w-[210px] z-10 pointer-events-none select-none">
            <svg
              viewBox="0 0 210 660"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-[0_14px_24px_rgba(2,6,23,0.45)]"
            >
              <defs>
                <linearGradient id="sfm-left-blend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#091024" />
                  <stop offset="100%" stopColor="#1b1106" />
                </linearGradient>
                <linearGradient id="wave-back" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d4a243" />
                  <stop offset="100%" stopColor="#b88326" />
                </linearGradient>
                <linearGradient id="wave-mid" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f2ca6b" />
                  <stop offset="100%" stopColor="#d9a642" />
                </linearGradient>
                <linearGradient id="wave-front" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fef0c7" />
                  <stop offset="100%" stopColor="#f7d888" />
                </linearGradient>
              </defs>

              {/* Midnight Navy left continuation shape */}
              <path
                d="M0,0 L125,0 C82,115 170,210 112,350 C62,470 155,565 110,660 L0,660 Z"
                fill="url(#sfm-left-blend)"
              />
              {/* Back warm bronze-gold wave */}
              <path
                d="M95,0 L175,0 C130,130 212,235 150,375 C98,492 185,575 142,660 L78,660 C118,560 40,468 96,348 C152,226 62,120 95,0 Z"
                fill="url(#wave-back)"
                opacity="0.92"
              />
              {/* Middle golden-amber organic rib */}
              <path
                d="M52,0 L132,0 C82,125 172,240 108,382 C55,500 138,575 95,660 L28,660 C72,562 -10,465 48,342 C104,220 18,118 52,0 Z"
                fill="url(#wave-mid)"
              />
              {/* Inner bright champagne-cream highlight curve */}
              <path
                d="M72,0 L108,0 C62,125 145,245 86,382 C38,496 112,575 74,660 L46,660 C84,565 12,468 68,346 C118,236 42,120 72,0 Z"
                fill="url(#wave-front)"
                opacity="0.82"
              />
            </svg>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* TOP OVERLAY HEADER INSIDE SFM JOURNEYS CARD                     */}
          {/* --------------------------------------------------------------- */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-10 lg:px-12 pt-5 sm:pt-7">
            {/* Editorial SFM Journeys Brand Mark */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center backdrop-blur-xs">
                <svg viewBox="0 0 36 28" className="w-6 h-5 text-amber-400 fill-none stroke-current" strokeWidth="2">
                  <path d="M9 15a9 9 0 0 1 18 0" strokeLinecap="round" />
                  <path d="M3 19c4-3 8 3 12 0s8 3 12 0 6 2 6 2" strokeLinecap="round" />
                  <path d="M5 24c4-2.5 8 2.5 12 0s8 2.5 12 0" strokeLinecap="round" opacity="0.7" />
                </svg>
              </div>
              <div>
                <span
                  className="block text-xl sm:text-2xl text-white font-normal tracking-tight leading-none"
                  style={{ fontFamily: '"Fraunces", Georgia, serif' }}
                >
                  SFM <span className="text-amber-400">Journeys</span>
                </span>
                <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.26em] text-amber-200/80 mt-1 font-medium">
                  SMILE FOR MILLIONS
                </span>
              </div>
            </div>

            {/* Translucent Overlay Nav Links + Outlined Amber Explore CTA */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-medium text-white drop-shadow-xs">
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(0);
                  navigateTo("/singapore-cruise-itinerary");
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer bg-transparent border-none p-0 text-white"
              >
                Singapore + Cruise
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(1);
                  navigateTo("/japan-itinerary");
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer bg-transparent border-none p-0 text-white"
              >
                Japan
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(2);
                  navigateTo("/europe-itinerary");
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer bg-transparent border-none p-0 text-white"
              >
                Europe
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("signature-spotlight")}
                className="hover:text-amber-300 transition-colors cursor-pointer bg-transparent border-none p-0 text-white"
              >
                Spotlight
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory?.("international");
                  scrollToSection("packages");
                }}
                className="border border-amber-300/85 hover:bg-amber-400 hover:text-slate-950 hover:border-amber-400 text-white font-semibold px-5 py-1.5 rounded-md transition-all cursor-pointer bg-slate-950/30 text-xs tracking-wide"
              >
                Explore
              </button>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* LEFT NAVY PANEL: EYEBROW, HEADLINE & POPULAR JOURNEYS 3-CARDS   */}
          {/* --------------------------------------------------------------- */}
          <div className="relative z-20 lg:w-[54%] px-4 sm:px-8 lg:px-12 pt-5 sm:pt-8 pb-2 sm:pb-4 space-y-5 sm:space-y-6">
            <div className="space-y-2.5 sm:space-y-3">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-amber-400">
                SINGAPORE CRUISE · JAPAN · EUROPE
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white leading-[1.1] tracking-[-0.02em] max-w-lg">
                Book the trip you’ll
                <br />
                <span className="text-amber-400">replay forever.</span>
              </h1>
            </div>

            {/* Popular Journeys Mini-Carousel Header + Golden Amber Arrow */}
            <div className="pt-1 sm:pt-2 w-full lg:max-w-[540px]">
              <div className="flex items-center justify-between mb-3.5 pr-1">
                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] text-white">
                  Popular Journeys
                </h2>
                <button
                  type="button"
                  onClick={handleCycleNext}
                  aria-label="Next featured destination"
                  className="w-7 h-7 rounded-full bg-amber-500 hover:bg-amber-400 border-[1.5px] border-white text-slate-950 flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.75]" />
                </button>
              </div>

              {/* 3 White Compact Destination Cards (3rd Bridges Over the Sage Wave) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {SIGNATURE_PACKAGES.map((pkg, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={pkg.id}
                      role="link"
                      tabIndex={0}
                      onMouseEnter={() => {
                        setActiveIndex(idx);
                        setCheckInDate(pkg.departureHint);
                      }}
                      onClick={() => navigateTo(pkg.detailsUrl)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          navigateTo(pkg.detailsUrl);
                        }
                      }}
                      className={`group bg-white rounded-[11px] p-1.5 pb-2.5 shadow-[0_14px_32px_rgba(2,6,23,0.38)] transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? "ring-2 ring-amber-400 -translate-y-1 shadow-[0_18px_38px_rgba(245,158,11,0.35)]"
                          : "hover:-translate-y-1 hover:ring-2 hover:ring-amber-300/80 opacity-95 hover:opacity-100"
                      }`}
                    >
                      <div className="relative h-24 sm:h-[92px] w-full rounded-[8px] overflow-hidden mb-2">
                        <img
                          src={pkg.cardImage}
                          alt={pkg.shortTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-1.5 left-1.5 bg-slate-950/70 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded-md">
                          {pkg.duration.split("/")[0]?.trim()}
                        </span>
                      </div>

                      <div className="px-1.5 space-y-1">
                        <div className="flex items-center justify-between gap-1">
                          <h3 className="text-xs font-extrabold text-slate-900 truncate group-hover:text-amber-700">
                            {pkg.shortTitle}
                          </h3>
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3 text-slate-400" />
                            {pkg.goingCount} people going
                          </span>
                        </div>

                        <div className="pt-1.5 mt-1 border-t border-slate-100 flex items-center justify-between gap-1">
                          <span className="text-[11px] font-black text-slate-900">
                            {formatPrice(pkg.priceInr)}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigateTo(pkg.detailsUrl);
                            }}
                            className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-lg shadow-sm shadow-amber-500/30 ring-1 ring-amber-400/60 group-hover:scale-105 transition-all cursor-pointer border-none flex items-center gap-0.5 shrink-0"
                          >
                            <span>Itinerary</span>
                            <ArrowRight className="w-2.5 h-2.5 stroke-[2.5]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* BOTTOM FLOATING GLASSMORPHIC BOOKING BAR (SFM Gold CTA)         */}
          {/* --------------------------------------------------------------- */}
          <div className="relative z-30 px-4 sm:px-8 lg:px-12 pb-6 sm:pb-8 pt-4">
            <div className="bg-slate-950/35 backdrop-blur-md border border-amber-300/35 rounded-[14px] p-2.5 sm:p-3 shadow-[0_22px_50px_rgba(2,6,23,0.48)] flex flex-col lg:flex-row items-stretch gap-2.5">
              {/* White 4-Segment Input Strip */}
              <div className="flex-1 bg-white rounded-[10px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.85fr_0.9fr_0.9fr] overflow-hidden">
                {/* Segment 1: Featured Journey Selector */}
                <label className="px-4 py-2.5 flex items-center gap-3 cursor-pointer hover:bg-slate-50/80 transition-colors border-b border-slate-200 sm:border-r lg:border-b-0">
                  <Home className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="block text-[10px] font-medium text-slate-500 leading-tight">
                      Signature Package
                    </span>
                    <div className="relative flex items-center">
                      <select
                        value={activeIndex}
                        onChange={(e) => {
                          const idx = Number(e.target.value);
                          setActiveIndex(idx);
                          const chosen = SIGNATURE_PACKAGES[idx];
                          if (chosen) setCheckInDate(chosen.departureHint);
                        }}
                        aria-label="Select signature package"
                        className="w-full bg-transparent text-xs sm:text-[13px] font-bold text-slate-900 pr-2 focus:outline-none cursor-pointer truncate"
                      >
                        {SIGNATURE_PACKAGES.map((pkg, idx) => (
                          <option key={pkg.id} value={idx}>
                            {pkg.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </label>

                {/* Segment 2: Preferred Departure */}
                <label className="px-4 py-2.5 flex items-center gap-3 cursor-pointer hover:bg-slate-50/80 transition-colors border-b border-slate-200 lg:border-b-0 lg:border-r">
                  <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="block text-[10px] font-medium text-slate-500 leading-tight">
                      Departure Date
                    </span>
                    <input
                      type="text"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-[13px] font-bold text-slate-900 focus:outline-none"
                    />
                  </div>
                </label>

                {/* Segment 3: Duration & Flights */}
                <div className="px-4 py-2.5 flex items-center gap-3 border-b border-slate-200 sm:border-b-0 sm:border-r">
                  <Plane className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="block text-[10px] font-medium text-slate-500 leading-tight">
                      Duration &amp; Flights
                    </span>
                    <span className="block text-xs sm:text-[13px] font-bold text-slate-900 truncate">
                      {activePkg.duration}
                    </span>
                  </div>
                </div>

                {/* Segment 4: Guests */}
                <label className="px-4 py-2.5 flex items-center gap-3 cursor-pointer hover:bg-slate-50/80 transition-colors">
                  <Users className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="block text-[10px] font-medium text-slate-500 leading-tight">
                      Travelers
                    </span>
                    <div className="relative flex items-center">
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        aria-label="Select travelers count"
                        className="w-full bg-transparent text-xs sm:text-[13px] font-bold text-slate-900 pr-2 focus:outline-none cursor-pointer truncate"
                      >
                        <option value="2 adults">2 adults (Couple)</option>
                        <option value="3 adults">3 adults</option>
                        <option value="4 adults">4 adults (Family)</option>
                        <option value="6+ group">6+ Custom Group</option>
                      </select>
                    </div>
                  </div>
                </label>
              </div>

              {/* Right SFM Signature Golden Amber CTA Button */}
              <button
                type="button"
                onClick={handleExploreCta}
                className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm px-7 py-3.5 rounded-[10px] shadow-[0_10px_28px_rgba(245,158,11,0.42)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0 flex items-center justify-center gap-2 border-none"
              >
                <span>Explore Experiences</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SIGNATURE SPOTLIGHT SECTION: SINGAPORE CRUISE · JAPAN · EUROPE      */}
      {/* =================================================================== */}
      <section
        id="signature-spotlight"
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#faefd4]/50 via-white to-slate-50 border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-amber-800 bg-amber-500/15 border border-amber-500/25 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Signature International Spotlight
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                Curated for <span className="text-amber-600">Singapore Cruise</span>,{" "}
                <span className="text-slate-950">Japan</span> &amp; <span className="text-amber-600">Europe</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-medium">
                Handpicked flagship departures with flights, 4★ luxury hotels, iconic rail &amp; cruise passes, and
                dedicated SFM tour concierge.
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("packages")}
              className="self-start md:self-auto inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 hover:text-amber-700 bg-white border border-slate-200 hover:border-amber-400 px-5 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <span>Browse All Packages</span>
              <ArrowRight className="w-4 h-4 text-amber-600" />
            </button>
          </div>

          {/* 3 Flagship Editorial Package Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SIGNATURE_PACKAGES.map((pkg, idx) => {
              const IconComp = pkg.icon === "ship" ? Ship : pkg.icon === "train" ? Train : Compass;
              const isSpotlightSelected = idx === activeIndex;
              return (
                <div
                  key={pkg.id}
                  role="link"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => navigateTo(pkg.detailsUrl)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigateTo(pkg.detailsUrl);
                    }
                  }}
                  className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                    isSpotlightSelected
                      ? "border-amber-400/80 shadow-[0_24px_55px_-15px_rgba(245,158,11,0.22)] -translate-y-1"
                      : "border-slate-200 shadow-lg shadow-slate-200/50 hover:-translate-y-1 hover:shadow-xl hover:border-amber-300"
                  }`}
                >
                  <div>
                    {/* Card Banner */}
                    <div className="relative h-56 sm:h-60 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="bg-slate-950/90 text-amber-400 border border-amber-400/30 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                          <IconComp className="w-3.5 h-3.5 text-amber-400" />
                          {pkg.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                        <span className="bg-white/20 backdrop-blur-md border border-white/30 text-[11px] font-bold px-3 py-1 rounded-full">
                          {pkg.duration}
                        </span>
                        <span className="text-[11px] font-semibold text-white/95 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-400" /> Flights &amp; Visa Support
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                          {pkg.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">{pkg.subtitle}</p>
                      </div>

                      <ul className="space-y-2 pt-1">
                        {pkg.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                            <span className="w-4 h-4 rounded-full bg-amber-500/15 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Price & Action Footer */}
                  <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Package Starts From
                      </span>
                      <span className="text-2xl font-black text-slate-950">{formatPrice(pkg.priceInr)}</span>
                      <span className="text-xs text-slate-500"> / person</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlanTripClick(pkg.title);
                        }}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer border-none"
                      >
                        Get Quote
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateTo(pkg.detailsUrl);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-lg shadow-amber-500/30 ring-1 ring-amber-300 group-hover:scale-[1.03] transition-all cursor-pointer border-none"
                      >
                        <span>View Itinerary</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
