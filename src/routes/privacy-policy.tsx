import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  Lock,
  Eye,
  FileText,
  UserCheck,
  Globe2,
  Phone,
  Mail,
  ChevronLeft,
  Printer,
  Share2,
  Check,
  Building2,
  AlertCircle,
  HelpCircle,
  ExternalLink,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/Sections";
import sfmLogo from "@/assets/sfm-logo.png";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | SFM Travels India" },
      {
        name: "description",
        content:
          "Read the official Privacy Policy of SFM Travels India. Learn how we collect, use, store, and protect your travel information in compliance with Indian privacy laws.",
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

const SECTIONS = [
  { id: "introduction", num: "1", title: "Introduction" },
  { id: "information-we-collect", num: "2", title: "Information We Collect" },
  { id: "how-we-use-information", num: "3", title: "How We Use Your Information" },
  { id: "sharing-of-information", num: "4", title: "Sharing of Information" },
  { id: "cookies-analytics", num: "5", title: "Cookies and Website Analytics" },
  { id: "third-party-services", num: "6", title: "Third-Party Websites and Services" },
  { id: "data-security", num: "7", title: "Data Security" },
  { id: "data-retention", num: "8", title: "Data Retention" },
  { id: "privacy-rights", num: "9", title: "Your Privacy Rights" },
  { id: "children-privacy", num: "10", title: "Children's Privacy" },
  { id: "legal-compliance", num: "11", title: "Legal Compliance" },
  { id: "changes-to-policy", num: "12", title: "Changes to This Privacy Policy" },
  { id: "contact-us", num: "13", title: "Contact Us" },
];

export function PrivacyPolicyPage() {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("introduction");

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-slate-900 font-outfit selection:bg-amber-100 selection:text-amber-900">
      {/* Top Navbar */}
      <Navbar onPlanTripClick={() => navigateTo("/#enquiry")} />

      {/* Hero Header */}
      <header className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-[#121820] text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-amber-500/20 overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6">
            <button
              onClick={() => navigateTo("/")}
              className="hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-none p-0 text-slate-400"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400">Legal</span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-300">Privacy Policy</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-wider mb-3">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Official Legal Notice</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white">
                Privacy Policy
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl font-normal leading-relaxed">
                SFM Travels India • Dedicated to protecting your personal information and privacy rights.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium">
                <span>
                  Official Website:{" "}
                  <a
                    href="https://sfmtravels.co.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 hover:underline font-semibold"
                  >
                    https://sfmtravels.co.in/
                  </a>
                </span>
                <span>•</span>
                <span>Compliance: Digital Personal Data Protection Act, 2023</span>
              </div>
            </div>

            {/* Quick Actions (Print / Copy Link) */}
            <div className="flex items-center gap-3 shrink-0 print:hidden">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-bold transition-all border border-white/10 cursor-pointer"
                title="Print this privacy policy"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span>Print Document</span>
              </button>
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all shadow-md cursor-pointer border-none"
                title="Copy link to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-slate-950" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-slate-950" />
                    <span>Share Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout with Sidebar Table of Contents */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Desktop Table of Contents Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 print:hidden">
            <div className="sticky top-24 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-bold text-sm">
                <FileText className="w-4 h-4 text-amber-600" />
                <span>Table of Contents</span>
              </div>
              <nav className="space-y-1 text-xs max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
                {SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors flex items-center gap-2.5 cursor-pointer border-none ${
                      activeSection === sec.id
                        ? "bg-amber-50 text-amber-900 font-bold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 font-mono text-[10px] flex items-center justify-center shrink-0">
                      {sec.num}
                    </span>
                    <span className="truncate">{sec.title}</span>
                  </button>
                ))}
              </nav>

              <div className="pt-4 border-t border-slate-100">
                <div className="p-3.5 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs space-y-1.5">
                  <p className="font-bold text-amber-950 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
                    <span>Have a privacy concern?</span>
                  </p>
                  <p className="text-[11px] text-amber-900/80 leading-relaxed">
                    Write directly to our Data Governance desk at{" "}
                    <a href="mailto:Info@sfmtravels.com" className="font-bold underline text-amber-900">
                      Info@sfmtravels.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Legal Policy Content (8 Columns) */}
          <article className="lg:col-span-8 space-y-8 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-sm">
            {/* Header Document Summary */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50/60 to-orange-50/50 border border-amber-200/60 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>SFM Travels India • Privacy Commitment</span>
              </div>
              <p>
                This Privacy Policy applies to the official portal of <strong>SFM Travels India</strong> (
                <a href="https://sfmtravels.co.in/" target="_blank" rel="noreferrer" className="text-amber-700 font-bold underline">
                  https://sfmtravels.co.in/
                </a>
                ). It outlines the protocols governing how your details are obtained, processed, stored, and safeguarded.
              </p>
            </div>

            {/* 1. Introduction */}
            <section id="introduction" className="scroll-mt-24 space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  1
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Introduction
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>
                  Welcome to <strong>SFM Travels India</strong>. We value your privacy and are committed to protecting the
                  personal information of our visitors, customers, and users.
                </p>
                <p>
                  This Privacy Policy explains how we collect, use, store, and protect your information when you visit our
                  website, browse tour packages, view travel itineraries, contact us, or use our travel-related services.
                </p>
                <p className="font-semibold text-slate-900 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  By accessing our website, you agree to the practices described in this Privacy Policy.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 2. Information We Collect */}
            <section id="information-we-collect" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  2
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Information We Collect
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>We may collect the following types of information:</p>
                <div className="space-y-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-slate-900 text-sm">
                      • Personal Information
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Name, phone number, email address, and other details you voluntarily provide through our enquiry or contact forms.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-slate-900 text-sm">
                      • Travel Information
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Destination preferences, travel dates, number of travellers, hotel preferences, and other information required to prepare travel packages or itineraries.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-slate-900 text-sm">
                      • Booking Information
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Details required to assist with flight bookings, hotel reservations, sightseeing, transportation, and other travel services.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-slate-900 text-sm">
                      • Technical Information
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      IP address, browser type, device information, website usage, and other technical data collected through cookies or analytics tools, where applicable.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 3. How We Use Your Information */}
            <section id="how-we-use-information" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  How We Use Your Information
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-2 pl-11">
                <p>We may use your information for the following purposes:</p>
                <ul className="space-y-2 pt-1">
                  {[
                    "To respond to travel enquiries and customer requests.",
                    "To provide tour packages, travel itineraries, and customized travel plans.",
                    "To assist with hotel, flight, transport, sightseeing, and other travel arrangements.",
                    "To communicate package details, prices, offers, and updates.",
                    "To improve our website, services, and customer experience.",
                    "To maintain records and comply with applicable legal obligations.",
                    "To prevent fraudulent, unauthorized, or suspicious activities.",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 4. Sharing of Information */}
            <section id="sharing-of-information" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  4
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Sharing of Information
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60 font-semibold text-emerald-950 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>SFM Travels India does not sell or rent customers' personal information to third parties.</span>
                </div>
                <p>
                  We may share necessary information with trusted service providers, including hotels, airlines, transport
                  operators, travel partners, booking platforms, and other vendors, strictly when required to provide the
                  requested travel services.
                </p>
                <p>
                  We may also disclose information when required by applicable laws, legal proceedings, government authorities,
                  or to protect our legal rights.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 5. Cookies and Website Analytics */}
            <section id="cookies-analytics" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  5
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Cookies and Website Analytics
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>
                  Our website may use cookies and similar technologies to improve website functionality, understand visitor
                  behaviour, analyse website traffic, and enhance the browsing experience.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  You may choose to disable cookies through your browser settings. However, certain website features may not
                  function properly if cookies are disabled.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 6. Third-Party Websites and Services */}
            <section id="third-party-services" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  6
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Third-Party Websites and Services
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>
                  Our website may contain links to third-party websites, booking platforms, airline websites, hotel websites,
                  or other external services.
                </p>
                <p>
                  We are not responsible for the privacy policies, content, security, or practices of third-party websites.
                  Visitors are encouraged to review the respective privacy policies before sharing their personal information
                  with such websites.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 7. Data Security */}
            <section id="data-security" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  7
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Data Security
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>
                  We take reasonable technical and organizational measures to protect your personal information from
                  unauthorized access, misuse, disclosure, alteration, or loss.
                </p>
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    However, no method of internet transmission or electronic storage is completely secure, and we cannot
                    guarantee absolute security of information.
                  </span>
                </div>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 8. Data Retention */}
            <section id="data-retention" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  8
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Data Retention
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>
                  We retain personal information only for as long as necessary to fulfil the purposes for which it was
                  collected, including travel services, customer support, business records, legal requirements, and dispute
                  resolution.
                </p>
                <p>
                  When information is no longer required, we may securely delete it or anonymize it, subject to applicable laws.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 9. Your Privacy Rights */}
            <section id="privacy-rights" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  9
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Your Privacy Rights
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>Subject to applicable laws, you may have the right to:</p>
                <ul className="space-y-2 pt-1">
                  {[
                    "Request access to your personal information.",
                    "Request correction or updating of inaccurate information.",
                    "Request deletion of personal information, where legally permitted.",
                    "Withdraw consent for certain uses of your information.",
                    "Raise concerns or complaints regarding the use of your personal data.",
                  ].map((right, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{right}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs sm:text-sm text-slate-600 pt-2 font-medium">
                  To exercise these rights, you may contact us using the contact details provided below.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 10. Children's Privacy */}
            <section id="children-privacy" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  10
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Children's Privacy
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>
                  Our website and travel services are not intended to knowingly collect personal information from children
                  independently without appropriate consent or involvement of a parent or legal guardian, where required by
                  law.
                </p>
                <p>
                  If we become aware that personal information has been collected improperly, we will take reasonable steps
                  to address the matter.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 11. Legal Compliance */}
            <section id="legal-compliance" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  11
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Legal Compliance
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  SFM Travels India seeks to handle personal information in accordance with applicable Indian laws and
                  regulations relating to data protection and privacy, including the{" "}
                  <strong className="text-slate-900">Digital Personal Data Protection Act, 2023</strong>, and applicable
                  rules, to the extent in force and applicable.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 12. Changes to This Privacy Policy */}
            <section id="changes-to-policy" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  12
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Changes to This Privacy Policy
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 pl-11">
                <p>
                  We reserve the right to update, modify, or amend this Privacy Policy at any time to reflect changes in our
                  website, services, legal requirements, or business practices.
                </p>
                <p className="font-semibold text-slate-900">
                  Any updated Privacy Policy will be published on this page with the revised effective date.
                </p>
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* 13. Contact Us */}
            <section id="contact-us" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center shrink-0">
                  13
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  Contact Us
                </h2>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-4 pl-11">
                <p>
                  If you have any questions, concerns, or requests regarding this Privacy Policy or your personal information,
                  please contact us:
                </p>

                {/* Verified Contact Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-md space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                    <img src={sfmLogo} alt="SFM Travels" className="w-7 h-7 object-contain rounded-full" />
                    <div>
                      <h3 className="font-bold text-white text-base">SFM Travels India</h3>
                      <p className="text-xs text-amber-400">Smile For Millions • Trusted Travel Partner</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                    <div className="space-y-1">
                      <span className="text-slate-400 text-xs flex items-center gap-1.5">
                        <Globe2 className="w-3.5 h-3.5 text-teal-400" />
                        Website
                      </span>
                      <a
                        href="https://sfmtravels.co.in/"
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-white hover:text-amber-400 transition-colors block truncate"
                      >
                        https://sfmtravels.co.in/
                      </a>
                    </div>

                    <div className="space-y-1">
                      <span className="text-slate-400 text-xs flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-teal-400" />
                        Email Desk
                      </span>
                      <a
                        href="mailto:Info@sfmtravels.com"
                        className="font-bold text-white hover:text-amber-400 transition-colors block"
                      >
                        Info@sfmtravels.com
                      </a>
                    </div>

                    <div className="space-y-1">
                      <span className="text-slate-400 text-xs flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-teal-400" />
                        Direct Phone
                      </span>
                      <a
                        href="tel:9711038584"
                        className="font-bold text-white hover:text-amber-400 transition-colors block font-mono"
                      >
                        +91 9711038584
                      </a>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 pt-2 italic">
                  We will make reasonable efforts to respond to your privacy-related queries and concerns.
                </p>
              </div>
            </section>

            {/* Document Footer Notice */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <span>© SFM Travels India. All Rights Reserved.</span>
              <span>Effective Date: November 2026</span>
            </div>
          </article>
        </div>
      </main>

      {/* Global Footer */}
      <FooterSection />
    </div>
  );
}
