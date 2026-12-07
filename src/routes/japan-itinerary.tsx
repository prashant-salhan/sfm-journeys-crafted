import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Hotel,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Phone,
  MessageCircle,
  ExternalLink,
  HelpCircle,
  Award,
  Sun,
  Moon,
  Info,
  Compass,
  Utensils,
  Waves,
  Car,
  Ticket,
  Camera,
  Layers,
  Building,
} from "lucide-react";

import { useCurrency } from "@/context/CurrencyContext";
import { InlineEnquiryForm } from "@/components/InlineEnquiryForm";
import { CircularSocialMenu } from "@/components/CircularSocialMenu";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/Sections";

export const Route = createFileRoute("/japan-itinerary")({
  head: () => ({
    meta: [
      { title: "Wonders of Japan Experience (7 Days / 6 Nights) | SFM Travels" },
      {
        name: "description",
        content:
          "Explore Tokyo Skytree, Mount Fuji 5th Station, Kyoto Fushimi Inari Shrine & Shinkansen Bullet Train with SFM Travels. 4-Star hotels with flights included.",
      },
    ],
  }),
  component: JapanItineraryPage,
});

const INCLUSIONS = [
  "06 Nights accommodation in 4-Star Hotels (Tokyo & Kyoto)",
  "Daily Japanese & Western Buffet Breakfast",
  "Return International Flights & JR Bullet Train (Shinkansen) Passes",
  "Full-Day Mount Fuji & Hakone Cruise Tour with Cable Car",
  "Tokyo Skytree & Shibuya Crossing Guided Tour",
  "Kyoto Fushimi Inari Shrine & Arashiyama Bamboo Grove Excursion",
  "Private Airport Transfers in Tokyo & Osaka",
  "Japan Visa Assistance & Dedicated English Tour Guide",
];

const HIGHLIGHTS = [
  { icon: Hotel, title: "4-Star Hotels", desc: "6 Nights Premium Stay" },
  { icon: Utensils, title: "Daily Breakfast", desc: "Buffet Spread" },
  { icon: Plane, title: "Flights Included", desc: "Return Economy" },
  { icon: Car, title: "Bullet Train", desc: "Shinkansen Pass" },
  { icon: Ticket, title: "Mt. Fuji & Kyoto", desc: "All Entry Tickets" },
];

export function JapanItineraryPage() {
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState<"itinerary" | "inclusions" | "transfers">("itinerary");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const priceInr = 149999;
  const whatsappNumber = "919711038584";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi SFM Travels! I want to book / inquire about the Wonders of Japan Experience (7 Days / 6 Nights, ₹1,49,999/person) package."
  )}`;

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* Top Sticky Navbar matching main site */}
      <div className="sticky top-0 z-50 w-full pointer-events-auto">
        <Navbar
          onPlanTripClick={() => {
            const el = document.getElementById("enquiry-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      {/* Main Content Area */}
      <main className="pb-24">
        {/* Hero Section */}
        <section className="relative pt-12 pb-16 bg-gradient-to-b from-amber-50/70 via-white to-white border-b border-slate-200/80 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-400/15 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
              <a href="/" className="hover:text-amber-600 transition-colors">Home</a>
              <span>/</span>
              <span className="text-slate-600 font-medium">International Packages</span>
              <span>/</span>
              <span className="text-amber-600 font-semibold">Japan</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column - Main Details */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-amber-500/15 text-amber-800 border border-amber-400/40 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Japan Special • 4★ Experience
                  </span>
                  <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    06 Nights / 07 Days
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  Wonders of Japan Experience
                </h1>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Immerse yourself in Japan's extraordinary blend of ancient tradition and futuristic innovation. Explore Tokyo's neon districts, witness majestic Mount Fuji, ride the iconic Bullet Train (Shinkansen), and wander through Kyoto's historic red torii gate shrines and bamboo groves.
                </p>

                {/* Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-4">
                  {HIGHLIGHTS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="bg-white shadow-sm border border-slate-200 rounded-2xl p-3 text-center space-y-1 hover:border-amber-400 transition-colors min-w-0"
                      >
                        <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 leading-tight break-words">{item.title}</h4>
                        <p className="text-[10px] sm:text-[11px] text-slate-500 break-words">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column - Price & Quick Booking Box */}
              <div className="lg:col-span-4">
                <div className="bg-white border border-amber-300/80 rounded-3xl p-6 shadow-xl shadow-slate-200/70 space-y-6 sticky top-24">
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                      Package Price Starts From
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black text-amber-600">
                        {formatPrice(priceInr)}
                      </span>
                      <span className="text-xs text-slate-500">/ Person</span>
                    </div>
                    <p className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Includes Tokyo, Mt. Fuji, Kyoto & Bullet Train
                    </p>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 px-4 rounded-2xl text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-amber-500/20 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 fill-slate-950" />
                      <span>Book Via WhatsApp</span>
                    </a>

                    <a
                      href="tel:+919711038584"
                      className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3 px-4 rounded-2xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer border border-slate-200"
                    >
                      <Phone className="w-4 h-4 text-amber-600" />
                      <span>Call Expert (+91 97110 38584)</span>
                    </a>
                  </div>

                  <div className="pt-2 text-center text-[11px] text-slate-500 flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    <span>Best Price Guaranteed • Japan Visa Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="flex border-b border-slate-200 gap-2 sm:gap-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab("itinerary")}
              className={`py-4 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeTab === "itinerary"
                  ? "border-amber-500 text-amber-600"
                  : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Day-by-Day Detailed Itinerary</span>
            </button>

            <button
              onClick={() => setActiveTab("inclusions")}
              className={`py-4 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeTab === "inclusions"
                  ? "border-amber-500 text-amber-600"
                  : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Package Inclusions</span>
            </button>

            <button
              onClick={() => setActiveTab("transfers")}
              className={`py-4 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeTab === "transfers"
                  ? "border-amber-500 text-amber-600"
                  : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              <Info className="w-4 h-4" />
              <span>Transfers & Important Notes</span>
            </button>
          </div>
        </section>

        {/* Tab Contents */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              {activeTab === "itinerary" && (
                <div className="space-y-8">
                  {/* Day 1 */}
                  <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                      <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl uppercase">DAY 01</span>
                      <h3 className="text-xl font-bold text-slate-900">Arrival in Tokyo & Shinjuku Neon Night</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Arrive at Tokyo Narita / Haneda International Airport. Meet our representative for private transfer to your 4-star Tokyo hotel. Check in and relax. In the evening, explore Shinjuku's neon streetscapes and Omoide Yokocho.
                    </p>
                  </div>

                  {/* Day 2 */}
                  <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                      <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl uppercase">DAY 02</span>
                      <h3 className="text-xl font-bold text-slate-900">Tokyo City Highlights, Asakusa & Skytree</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Guided tour visiting Senso-ji Temple in Asakusa, Nakamise shopping street, Imperial Palace East Gardens, Shibuya Crossing, and observation deck entry at Tokyo Skytree.
                    </p>
                  </div>

                  {/* Day 3 */}
                  <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                      <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl uppercase">DAY 03</span>
                      <h3 className="text-xl font-bold text-slate-900">Mount Fuji 5th Station & Lake Ashi Cruise</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Travel to Mount Fuji 5th Station for spectacular mountain views. Ride the Hakone Ropeway cable car and take a scenic cruise on Lake Ashi aboard a pirate ship. Return to Tokyo.
                    </p>
                  </div>

                  {/* Day 4 */}
                  <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                      <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl uppercase">DAY 04</span>
                      <h3 className="text-xl font-bold text-slate-900">Shinkansen Bullet Train to Kyoto</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Experience Japan's famous Shinkansen Bullet Train at 320 km/h from Tokyo to Kyoto. Hotel check-in. In the evening, walk through Gion Geisha District and Pontocho Alley.
                    </p>
                  </div>

                  {/* Day 5 */}
                  <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                      <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl uppercase">DAY 05</span>
                      <h3 className="text-xl font-bold text-slate-900">Kyoto Fushimi Inari & Arashiyama Bamboo Grove</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Visit Fushimi Inari Shrine with thousands of vermilion torii gates, Kinkaku-ji (Golden Pavilion), and walk through the magical Arashiyama Bamboo Grove.
                    </p>
                  </div>

                  {/* Day 6 */}
                  <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                      <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl uppercase">DAY 06</span>
                      <h3 className="text-xl font-bold text-slate-900">Day Excursion to Nara Deer Park & Osaka Castle</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Short train ride to Nara to feed friendly free-roaming deer at Nara Park and visit Todai-ji Temple. Proceed to Osaka to photograph Osaka Castle and taste street food in Dotonbori.
                    </p>
                  </div>

                  {/* Day 7 */}
                  <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                      <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl uppercase">DAY 07</span>
                      <h3 className="text-xl font-bold text-slate-900">Departure from Kansai / Osaka Airport</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Enjoy breakfast at the hotel. Private transfer to Kansai International Airport (KIX) in Osaka for your return flight home.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "inclusions" && (
                <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                  <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-4">Package Inclusions</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {INCLUSIONS.map((item, index) => (
                      <div key={index} className="flex items-start gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-2xl">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-800 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "transfers" && (
                <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-4">Transfers & Visa Info</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>Bullet Train:</strong> Reserved Shinkansen seats between Tokyo & Kyoto.<br />
                    <strong>Transfers:</strong> Private airport transfers & guided luxury motorcoach.<br />
                    <strong>Visa Info:</strong> Japan E-Visa support provided for Indian passport holders.
                  </p>
                </div>
              )}
            </div>

            {/* Right Column - Inquiry Form */}
            <div className="lg:col-span-4 space-y-6" id="enquiry-section">
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xl shadow-slate-200/60 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-600" />
                  <span>Customize This Itinerary</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Want to add Universal Studios Japan or Hiroshima? Send us a message for a custom quote.
                </p>
                <InlineEnquiryForm initialPackageTitle="Wonders of Japan Experience" source="japan_itinerary_page" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
      <CircularSocialMenu />
    </div>
  );
}
