import { useState, useEffect, useRef, type FormEvent, type ClipboardEvent, type KeyboardEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import { CountryCodeSelector, DEFAULT_COUNTRY, type CountryOption } from "@/components/CountryCodeSelector";
import sfmLogo from "@/assets/sfm-logo.png";
import {
  X,
  Phone,
  Mail,
  Smartphone,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Lock,
  Eye,
  EyeOff,
  User,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Compass,
  Clock,
  Star,
  Plane,
  Globe2,
} from "lucide-react";

export interface AuthExperienceCardProps {
  isModal?: boolean;
  initialTab?: "otp_flow" | "password_login";
}

export function AuthExperienceCard({ isModal = true, initialTab }: AuthExperienceCardProps) {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalInitialMode,
    authModalInitialTab,
    sendOtp,
    verifyOtp,
    registerWithOtp,
    login,
    user,
  } = useAuth();

  // Mode & steps
  const [loginMethod, setLoginMethod] = useState<"otp_flow" | "password_login">(
    initialTab || authModalInitialTab || "otp_flow"
  );
  const [authMode, setAuthMode] = useState<"phone" | "email">("phone");
  const [step, setStep] = useState<"input" | "otp" | "register" | "success">("input");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [otpDelivered, setOtpDelivered] = useState(false);
  const [serverDeliveryNote, setServerDeliveryNote] = useState("");

  // OTP Step 1 State
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    DEFAULT_COUNTRY ?? { name: "India", code: "IN", dialCode: "+91", flag: "🇮🇳", formatHint: "10 digits" }
  );
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Registration Step 2 State
  const [fullName, setFullName] = useState("");
  const [secondaryContact, setSecondaryContact] = useState(""); // email if phone verified, or phone if email verified
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Direct Password Login State
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Subtle 3D parallax tilt for left showcase
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Sync mode/tab on modal open or prop change
  useEffect(() => {
    if (!isModal || isAuthModalOpen) {
      setAuthMode(authModalInitialMode || "phone");
      setLoginMethod(initialTab || authModalInitialTab || "otp_flow");
      setStep("input");
      setErrorMsg("");
      setSuccessMsg("");
      setOtpDelivered(false);
      setServerDeliveryNote("");
      setOtpValues(["", "", "", "", "", ""]);
      setResendTimer(30);
      setCanResend(false);
    }
  }, [isModal, isAuthModalOpen, authModalInitialMode, authModalInitialTab, initialTab]);

  // Countdown timer for Resend OTP
  useEffect(() => {
    if (step === "otp" && resendTimer > 0) {
      const timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
    return undefined;
  }, [step, resendTimer]);

  if (isModal && !isAuthModalOpen) return null;

  const navigateTo = (path: string) => {
    if (isModal) closeAuthModal();
    if (path.startsWith("/#")) {
      window.location.href = path;
      return;
    }
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const completeNavigationAfterAuth = () => {
    if (isModal) {
      closeAuthModal();
    } else {
      window.history.pushState({}, "", "/user-panel");
      window.dispatchEvent(new PopStateEvent("popstate"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Active identifier for OTP flow
  const activeIdentifier =
    authMode === "phone"
      ? phone.startsWith("+")
        ? phone.trim()
        : `${selectedCountry.dialCode}${phone.trim().replace(/\D/g, "")}`
      : email.trim().toLowerCase();

  // Handle Send OTP
  const handleSendOtp = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setServerDeliveryNote("");

    if (authMode === "phone") {
      const cleanDigits = phone.replace(/\D/g, "");
      if (cleanDigits.length < 7) {
        setErrorMsg("Please enter a valid mobile number (at least 7 digits).");
        return;
      }
    } else {
      if (!email.includes("@") || !email.includes(".")) {
        setErrorMsg("Please enter a valid Gmail or Email address.");
        return;
      }
    }

    setLoading(true);
    const result = await sendOtp(activeIdentifier, authMode);
    setLoading(false);

    if (result.success) {
      const delivered = authMode === "email" ? Boolean(result.emailSent) : Boolean(result.smsSent);
      setOtpDelivered(delivered);
      setServerDeliveryNote(result.message || "");
      setStep("otp");
      setResendTimer(30);
      setCanResend(false);
      setOtpValues(["", "", "", "", "", ""]);
      setSuccessMsg(delivered ? result.message || `OTP sent to ${activeIdentifier}` : "");
      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 100);
    } else {
      setErrorMsg(result.error || "Failed to send OTP. Please try again.");
    }
  };

  // Handle Resend OTP
  const handleResend = async () => {
    if (!canResend || loading) return;
    setErrorMsg("");
    setLoading(true);
    const result = await sendOtp(activeIdentifier, authMode);
    setLoading(false);
    if (result.success) {
      const delivered = authMode === "email" ? Boolean(result.emailSent) : Boolean(result.smsSent);
      setOtpDelivered(delivered);
      setServerDeliveryNote(result.message || "");
      setResendTimer(30);
      setCanResend(false);
      setSuccessMsg(delivered ? result.message || `A new OTP has been sent to ${activeIdentifier}` : "");
    } else {
      setErrorMsg(result.error || "Failed to resend OTP.");
    }
  };

  // Handle Individual OTP Input
  const handleOtpChange = (index: number, val: string) => {
    const char = val.replace(/\D/g, "").slice(-1);
    const newValues = [...otpValues];
    newValues[index] = char;
    setOtpValues(newValues);

    if (char && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    if (newValues.every((digit) => digit !== "")) {
      const fullOtp = newValues.join("");
      triggerVerify(fullOtp);
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!paste) return;
    const newVals = [...otpValues];
    for (let i = 0; i < paste.length; i++) {
      newVals[i] = paste[i] || "";
    }
    setOtpValues(newVals);
    if (paste.length === 6) {
      triggerVerify(paste);
    } else {
      otpRefs.current[paste.length]?.focus();
    }
  };

  // Trigger OTP Verification
  const triggerVerify = async (code: string) => {
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);
    const result = await verifyOtp(activeIdentifier, code);
    setLoading(false);

    if (result.success) {
      if (result.isNewUser) {
        setStep("register");
        setPassword("");
        setConfirmPassword("");
        setSecondaryContact("");
      } else {
        setStep("success");
        setTimeout(() => {
          completeNavigationAfterAuth();
        }, 1500);
      }
    } else {
      setErrorMsg(result.error || "Invalid OTP code. Please check and try again.");
    }
  };

  // Handle Final Registration Submit (Persisted to MongoDB Atlas registered_users)
  const handleCompleteRegistration = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!agreeTerms) {
      setErrorMsg("Please agree to our Terms of Service and Privacy Policy.");
      return;
    }

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const userEmail = authMode === "email" ? activeIdentifier : secondaryContact.trim().toLowerCase();
    const userPhone =
      authMode === "phone"
        ? activeIdentifier
        : secondaryContact.trim().startsWith("+")
          ? secondaryContact.trim()
          : `${selectedCountry.dialCode}${secondaryContact.replace(/\D/g, "")}`;

    if (!userEmail || !userEmail.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (!userPhone || userPhone.replace(/\D/g, "").length < 7) {
      setErrorMsg("Please provide a valid phone number (at least 7 digits).");
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match. Please re-enter your password.");
      return;
    }

    setLoading(true);
    const res = await registerWithOtp({
      fullName: fullName.trim(),
      email: userEmail,
      phone: userPhone,
      password,
      confirmPassword,
      travelStyle: "Luxury & Customized",
      preferredDestinations: ["Kashmir", "Dubai", "Bali"],
      authProvider: authMode === "email" ? "email_otp" : "phone_otp",
    });
    setLoading(false);

    if (res.success) {
      setStep("success");
      setTimeout(() => {
        completeNavigationAfterAuth();
      }, 1500);
    } else {
      setErrorMsg(res.error || "Failed to complete registration.");
    }
  };

  // Handle Password Sign In directly inside Card
  const handlePasswordLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!loginIdentifier.trim()) {
      setErrorMsg("Please enter your registered Email, Phone, or Member ID.");
      return;
    }
    if (!loginPassword) {
      setErrorMsg("Please enter your password.");
      return;
    }

    setLoading(true);
    const res = await login({ identifier: loginIdentifier.trim(), password: loginPassword });
    setLoading(false);

    if (res.success) {
      setStep("success");
      setTimeout(() => {
        completeNavigationAfterAuth();
      }, 1500);
    } else {
      setErrorMsg(res.error || "Invalid credentials. Please check and try again.");
    }
  };

  const handlePanelMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const cardContent = (
    <div
      className={`relative w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch bg-white border border-slate-200/90 rounded-3xl shadow-[0_30px_80px_-15px_rgba(15,23,42,0.34)] overflow-hidden font-outfit animate-auth-card-entrance ${
        isModal ? "max-w-[1020px] max-h-[92dvh] overflow-y-auto" : "max-w-6xl"
      }`}
    >
      {/* Close Button (Modal only) */}
      {isModal && (
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-all cursor-pointer border-none shadow-xs"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* ================================================================= */}
      {/* LEFT COLUMN: Dark Navy & Amber 3D Artifact Showcase (5 Cols)      */}
      {/* ================================================================= */}
      <div
        onMouseMove={handlePanelMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="lg:col-span-5 bg-gradient-to-br from-[#070d1f] via-[#0b132b] to-[#2e1605] text-white p-6 sm:p-7 lg:p-8 flex flex-col justify-between relative overflow-hidden select-none"
      >
        {/* Ambient 3D Lighting Orbs & Grid Depth */}
        <div
          className="absolute -top-12 -right-12 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl pointer-events-none transition-transform duration-300"
          style={{ transform: `translate(${tilt.x * 1.4}px, ${tilt.y * 1.4}px)` }}
        />
        <div
          className="absolute bottom-8 -left-12 w-60 h-60 bg-sky-500/15 rounded-full blur-3xl pointer-events-none transition-transform duration-300"
          style={{ transform: `translate(${-tilt.x * 1.2}px, ${-tilt.y * 1.2}px)` }}
        />
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(251, 191, 36, 0.85) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative z-10 space-y-4">
          {/* Top Brand Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <img
                src={sfmLogo}
                alt="SFM Travels"
                className="h-9 w-auto object-contain brightness-110 drop-shadow-md rounded-full bg-white/95 p-0.5 ring-2 ring-amber-400/30"
              />
              <span className="text-[11px] uppercase tracking-widest font-black text-amber-400 font-outfit border-l border-amber-400/30 pl-2.5">
                Traveler Club
              </span>
            </div>

            <span className="inline-flex items-center gap-1 bg-amber-500/15 text-amber-300 text-[10px] font-black px-2.5 py-1 rounded-full border border-amber-400/30 shadow-sm shadow-amber-950/40">
              <Sparkles className="w-3 h-3 text-amber-400" /> 15,000+ Members
            </span>
          </div>

          {/* ============================================================= */}
          {/* 3D INTERACTIVE TRAVEL ARTIFACT DIORAMA                        */}
          {/* ============================================================= */}
          <div
            className="relative h-[132px] w-full flex items-center justify-center my-1 transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${tilt.x * 0.9}deg) rotateX(${tilt.y * 0.9}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Soft Gold Pedestal Glow */}
            <div className="absolute bottom-1 w-48 h-6 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />

            {/* Artifact 1: 3D Metallic Gold Boarding Pass (Left-Center Tilted) */}
            <div
              className="relative z-10 -translate-x-10 translate-y-2 w-44 h-24 rounded-2xl bg-gradient-to-br from-slate-800/95 via-slate-900/95 to-amber-950/90 border border-t-amber-300/50 border-amber-400/25 shadow-[0_18px_35px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] p-3 flex flex-col justify-between backdrop-blur-md animate-passport-float-3d"
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black tracking-widest uppercase text-amber-300">
                  SFM • VIP PASS
                </span>
                <div className="w-5 h-3.5 rounded-sm bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-600 shadow-inner border border-amber-200/60" />
              </div>
              <div className="flex items-center justify-between text-white">
                <div>
                  <span className="text-[9px] text-slate-400 block leading-none">DEL</span>
                  <span className="text-xs font-black tracking-wide">INDIA</span>
                </div>
                <div className="flex items-center gap-1 text-amber-400">
                  <span className="w-3 border-t border-dashed border-amber-400/60" />
                  <Plane className="w-3.5 h-3.5 rotate-45 drop-shadow-[0_0_6px_rgba(251,191,36,0.7)]" />
                  <span className="w-3 border-t border-dashed border-amber-400/60" />
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-slate-400 block leading-none">DXB / DPS</span>
                  <span className="text-xs font-black tracking-wide text-amber-300">GLOBAL</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-1 text-[8px] text-slate-400 font-semibold">
                <span>PRIORITY MEMBER</span>
                <span className="text-emerald-400 font-bold">VERIFIED ✓</span>
              </div>
            </div>

            {/* Artifact 2: 3D Illuminated Globe + Orbiting Ring (Right-Center) */}
            <div className="relative z-20 translate-x-10 -translate-y-1 flex items-center justify-center">
              {/* Outer 3D Orbital Halo */}
              <div className="absolute w-32 h-32 rounded-full border border-amber-400/35 shadow-[0_0_18px_rgba(251,191,36,0.2)] animate-orbit-ring-3d pointer-events-none">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.95)]" />
              </div>

              {/* 3D Shaded Globe Sphere */}
              <div className="relative w-24 h-24 rounded-full bg-[radial-gradient(circle_at_30%_28%,#38bdf8_0%,#1d4ed8_38%,#0f172a_78%,#020617_100%)] shadow-[0_14px_30px_rgba(14,165,233,0.32),inset_-8px_-10px_18px_rgba(2,6,23,0.85),inset_4px_4px_12px_rgba(186,230,253,0.45)] border border-sky-300/30 flex items-center justify-center overflow-hidden animate-auth-coin-3d">
                <Globe2 className="w-20 h-20 text-sky-200/25 stroke-[1.1]" />
                {/* Specular 3D Light Glint */}
                <div className="absolute top-2 left-3 w-7 h-4 rounded-full bg-white/30 blur-[2px] -rotate-25 pointer-events-none" />
                {/* Glowing Destination Dots */}
                <span className="absolute top-7 right-6 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                <span className="absolute bottom-7 left-7 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </div>

              {/* Floating 3D Airplane Badge */}
              <div className="absolute -top-2 -right-3 w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 text-slate-950 shadow-[0_10px_20px_rgba(245,158,11,0.45),inset_0_1px_1px_rgba(255,255,255,0.6)] flex items-center justify-center border border-amber-200/70 animate-auth-plane-fly">
                <Plane className="w-4 h-4 -rotate-12 stroke-[2.5]" />
              </div>

              {/* Floating 3D Emerald Shield Gem */}
              <div className="absolute -bottom-2 -left-4 px-2 py-1 rounded-xl bg-gradient-to-br from-emerald-400/90 to-teal-700/90 text-white text-[9px] font-black shadow-[0_8px_18px_rgba(16,185,129,0.4)] border border-emerald-200/40 flex items-center gap-1 animate-auth-orbit-badge">
                <ShieldCheck className="w-3 h-3" />
                <span>BEST DEAL</span>
              </div>
            </div>
          </div>

          {/* Headline Block */}
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-[26px] lg:text-[28px] font-black tracking-tight font-display text-white leading-[1.12]">
              Your Personalized <span className="text-amber-400">Travel Panel</span> Awaits.
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed font-outfit">
              Register once to track holiday enquiries, download custom day-wise itineraries, view booking vouchers,
              and unlock member pricing.
            </p>
          </div>

          {/* Key Benefits List with 3D Glass Bevels */}
          <div
            className="space-y-2.5 pt-0.5 font-outfit text-xs transition-transform duration-300"
            style={{
              transform: `perspective(900px) rotateY(${tilt.x * 0.25}deg) rotateX(${tilt.y * 0.25}deg)`,
            }}
          >
            <div className="flex items-start gap-3 bg-gradient-to-br from-white/10 via-white/[0.04] to-transparent border border-white/10 border-t-white/20 p-2.5 rounded-2xl backdrop-blur-xs shadow-[0_8px_20px_rgba(0,0,0,0.28)] hover-card-3d">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400/30 to-amber-600/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-300/30 shadow-[0_4px_12px_rgba(245,158,11,0.25)]">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <strong className="text-white block font-bold text-xs sm:text-[13px]">
                  Customized Day-Wise Itineraries
                </strong>
                <span className="text-slate-400 text-[11px] leading-tight block">
                  Tailored plans for Bali, Singapore, Vietnam, Europe &amp; Kashmir.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-gradient-to-br from-white/10 via-white/[0.04] to-transparent border border-white/10 border-t-white/20 p-2.5 rounded-2xl backdrop-blur-xs shadow-[0_8px_20px_rgba(0,0,0,0.28)] hover-card-3d">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400/30 to-emerald-600/20 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-300/30 shadow-[0_4px_12px_rgba(16,185,129,0.25)]">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <strong className="text-white block font-bold text-xs sm:text-[13px]">
                  15–30 Minute Specialist Callback
                </strong>
                <span className="text-slate-400 text-[11px] leading-tight block">
                  Assigned to a dedicated senior travel planner immediately.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-gradient-to-br from-white/10 via-white/[0.04] to-transparent border border-white/10 border-t-white/20 p-2.5 rounded-2xl backdrop-blur-xs shadow-[0_8px_20px_rgba(0,0,0,0.28)] hover-card-3d">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-400/30 to-sky-600/20 text-sky-300 flex items-center justify-center shrink-0 border border-sky-300/30 shadow-[0_4px_12px_rgba(56,189,248,0.25)]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <strong className="text-white block font-bold text-xs sm:text-[13px]">
                  Transparent Best Price Guarantee
                </strong>
                <span className="text-slate-400 text-[11px] leading-tight block">
                  Direct hotel &amp; flight inventory rates without hidden fees.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Badge */}
        <div className="relative z-10 pt-3.5 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300 font-outfit">
          <div className="flex items-center gap-1.5">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-white">4.9 / 5</span>
          </div>
          <span className="text-slate-400 text-[11px]">Official SFM Travels Portal</span>
        </div>
      </div>

      {/* ================================================================= */}
      {/* RIGHT COLUMN: Progressive OTP & Password Form (7 Cols)            */}
      {/* ================================================================= */}
      <div className={`lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-center bg-white ${isModal ? "overflow-y-auto" : ""}`}>
        <div className="max-w-md mx-auto w-full space-y-5">
          {step === "success" ? (
            /* =========================================================== */
            /* SUCCESS CELEBRATION VIEW                                    */
            /* =========================================================== */
            <div className="py-10 text-center space-y-4 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 float-3d">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950 font-display">
                Welcome{user?.fullName ? `, ${user.fullName.split(" ")[0]}` : " to SFM Travels"}!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xs mx-auto leading-relaxed">
                Your Traveler Club account is verified and synced with MongoDB Atlas. Entering your dashboard now...
              </p>
              <button
                type="button"
                onClick={completeNavigationAfterAuth}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 text-slate-950 font-black px-6 py-3 rounded-2xl text-xs uppercase tracking-wider shadow-md cursor-pointer border-none"
              >
                <span>Open User Panel Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : loginMethod === "password_login" ? (
            /* =========================================================== */
            /* INLINE PASSWORD LOGIN VIEW                                  */
            /* =========================================================== */
            <div className="space-y-5 animate-fade-in">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 block font-outfit">
                    Returning Traveler
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[11px] font-bold text-slate-500 font-outfit">Password Sign In</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-display">
                  Log In to Your Account
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-outfit">
                  Sign in with your registered Email, Phone Number, or SFM Member ID.
                </p>
              </div>

              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm p-3.5 rounded-2xl flex items-center gap-2.5 animate-shake">
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  <p className="font-medium">{errorMsg}</p>
                </div>
              )}

              <form onSubmit={handlePasswordLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email, Mobile Phone, or Member ID <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={loginIdentifier}
                      onChange={(e) => {
                        setLoginIdentifier(e.target.value);
                        setErrorMsg("");
                      }}
                      placeholder="e.g. yourname@gmail.com or +919876543210"
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 shadow-2xs"
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Account Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        setErrorMsg("");
                      }}
                      placeholder="Enter your password"
                      className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 shadow-2xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 bg-transparent border-none cursor-pointer"
                    >
                      {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-600 hover:to-amber-700 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg shadow-amber-500/25 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] border-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Verifying Account...</span>
                    </>
                  ) : (
                    <>
                      <span>SIGN IN TO TRAVELER ACCOUNT</span>
                      <ArrowRight className="w-4 h-4 text-slate-950" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-1 text-center space-y-3">
                <div className="relative my-2 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <span className="relative bg-white px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Or verify with OTP
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod("otp_flow");
                    setStep("input");
                    setErrorMsg("");
                  }}
                  className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-slate-900/15 hover:scale-[1.01] active:scale-[0.99] border-none uppercase tracking-wider"
                >
                  <Smartphone className="w-4 h-4 text-amber-400" />
                  <span>Use Mobile SMS / Gmail OTP Instead</span>
                </button>
              </div>
            </div>
          ) : (
            /* =========================================================== */
            /* OTP VERIFICATION + PROGRESSIVE PROFILE & PASSWORD FLOW      */
            /* =========================================================== */
            <div className="space-y-5">
              {/* Progress Step Header */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 block font-outfit">
                    {step === "register" ? "Step 2 of 2: Set Password & Profile" : "Step 1 of 2: Verification"}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[11px] font-bold text-slate-500 font-outfit">
                    {step === "register" ? "OTP Verified ✓" : "OTP Required"}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-display">
                  {step === "register" ? "Create Your Account" : "Verify Your Mobile or Email"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-outfit">
                  {step === "register" ? (
                    <>
                      Already registered?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setLoginMethod("password_login");
                          setErrorMsg("");
                        }}
                        className="text-amber-600 hover:text-amber-700 font-bold underline cursor-pointer bg-transparent border-none p-0 inline"
                      >
                        Log in here
                      </button>
                    </>
                  ) : (
                    "Please verify with OTP first to unlock the registration and password form."
                  )}
                </p>
              </div>

              {/* Step Progress Pill Indicator */}
              <div className="grid grid-cols-2 gap-2 font-outfit text-xs">
                <div
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                    step === "register"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800 font-bold"
                      : "bg-amber-50 border-amber-300 text-amber-950 font-black shadow-2xs"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      step === "register" ? "bg-emerald-600 text-white" : "bg-amber-600 text-white"
                    }`}
                  >
                    {step === "register" ? "✓" : "1"}
                  </span>
                  <span>1. Verify OTP</span>
                </div>

                <div
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                    step === "register"
                      ? "bg-amber-50 border-amber-300 text-amber-950 font-black shadow-2xs"
                      : "bg-slate-50 border-slate-200 text-slate-400 font-medium"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      step === "register" ? "bg-amber-600 text-white" : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    2
                  </span>
                  <span>2. Profile &amp; Password</span>
                </div>
              </div>

              {/* Error Banner */}
              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm p-3.5 rounded-2xl flex items-center gap-2.5 font-outfit animate-shake">
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  <p className="font-medium">{errorMsg}</p>
                </div>
              )}

              {/* Success Banner */}
              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm p-3.5 rounded-2xl flex items-center gap-2.5 font-outfit animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <p className="font-semibold">{successMsg}</p>
                </div>
              )}

              {/* STEP 1A: INPUT MOBILE OR GOOGLE MAIL */}
              {step === "input" && (
                <form onSubmit={handleSendOtp} className="space-y-4 font-outfit">
                  {/* Method Selector: Mobile Phone vs Google Mail */}
                  <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode("phone");
                        setErrorMsg("");
                        setSuccessMsg("");
                      }}
                      className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer border-none ${
                        authMode === "phone"
                          ? "bg-white text-slate-950 shadow-sm shadow-slate-300"
                          : "bg-transparent text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5 text-amber-600" />
                      <span>Mobile (SMS OTP)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode("email");
                        setErrorMsg("");
                        setSuccessMsg("");
                      }}
                      className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer border-none ${
                        authMode === "email"
                          ? "bg-white text-slate-950 shadow-sm shadow-slate-300"
                          : "bg-transparent text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5 text-blue-600" />
                      <span>Google Mail (Email OTP)</span>
                    </button>
                  </div>

                  {authMode === "phone" ? (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile / WhatsApp Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex items-center border border-slate-200 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 rounded-xl transition-all bg-white shadow-2xs relative">
                        <CountryCodeSelector
                          selectedCountry={selectedCountry}
                          onSelectCountry={(c) => {
                            setSelectedCountry(c);
                            setErrorMsg("");
                          }}
                        />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value.replace(/\D/g, "").slice(0, 15));
                            setErrorMsg("");
                          }}
                          placeholder={
                            selectedCountry.formatHint
                              ? `Enter mobile number (${selectedCountry.formatHint})`
                              : "Enter mobile number"
                          }
                          className="w-full px-3.5 py-3 text-xs sm:text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none rounded-r-xl"
                          maxLength={15}
                          autoFocus
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        We will send a 6-digit OTP code to {selectedCountry.dialCode} via SMS.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Google Mail or Email Address <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex items-center border border-slate-200 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 rounded-xl overflow-hidden transition-all bg-white shadow-2xs">
                        <div className="px-3.5 py-3 bg-slate-50 border-r border-slate-200 text-slate-500">
                          <Mail className="w-4 h-4 text-amber-600" />
                        </div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setErrorMsg("");
                          }}
                          placeholder="e.g. yourname@gmail.com"
                          className="w-full px-3.5 py-3 text-xs sm:text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                          autoFocus
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        We will send a 6-digit verification code to your Google Mail inbox.
                      </p>
                    </div>
                  )}

                  {/* Primary SEND VERIFICATION OTP Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-600 hover:to-amber-700 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg shadow-amber-500/25 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] border-none"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                        <span className="text-slate-950 font-black">Sending Verification Code...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-slate-950 font-black">SEND VERIFICATION OTP</span>
                        <ArrowRight className="w-4 h-4 text-slate-950" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* STEP 1B: ENTER 6-DIGIT OTP */}
              {step === "otp" && (
                <div className="space-y-4 font-outfit animate-fade-in">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setStep("input");
                          setErrorMsg("");
                        }}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer bg-transparent border-none"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        Verify {authMode === "phone" ? "Mobile Number" : "Email"}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setStep("input");
                        setErrorMsg("");
                      }}
                      className="text-xs text-amber-700 hover:text-amber-800 font-bold underline bg-transparent border-none cursor-pointer"
                    >
                      Change {authMode === "phone" ? "Number" : "Email"}
                    </button>
                  </div>

                  {/* Delivery Notification Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-orange-500/15 border border-amber-300 text-slate-800 space-y-1.5 text-left shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs font-black text-amber-950">
                        {authMode === "email" ? (
                          <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                        ) : (
                          <Smartphone className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <span>
                          {otpDelivered
                            ? authMode === "email"
                              ? "OTP Sent via Email"
                              : "OTP Sent via SMS"
                            : authMode === "email"
                              ? "Email Delivery Status"
                              : "SMS Gateway Pending"}
                        </span>
                      </span>
                      <span className="text-[10px] font-bold bg-amber-200/90 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-300">
                        {authMode === "email" ? "Email Inbox" : "Mobile SMS"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {otpDelivered ? (
                        <>
                          A 6-digit verification code has been dispatched to{" "}
                          <strong className="text-slate-950 font-mono">{activeIdentifier}</strong>. Please check your{" "}
                          {authMode === "email" ? "inbox (and spam folder)" : "text messages"} and enter it below.
                        </>
                      ) : (
                        serverDeliveryNote ||
                        `Verification code generated for ${activeIdentifier}. Please check your ${
                          authMode === "email" ? "email inbox" : "SMS messages"
                        } or server console.`
                      )}
                    </p>
                  </div>

                  {/* 6-Digit OTP Boxes */}
                  <div className="flex items-center justify-between gap-2 sm:gap-2.5 my-2" onPaste={handleOtpPaste}>
                    {otpValues.map((val, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={1}
                        value={val}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="w-10 sm:w-12 h-12 text-center text-lg sm:text-xl font-black text-slate-900 bg-white border-2 border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 rounded-xl focus:outline-none transition-all shadow-2xs"
                      />
                    ))}
                  </div>

                  {/* Resend Timer */}
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                    <span>
                      {resendTimer > 0 ? (
                        `Resend OTP in 00:${resendTimer < 10 ? `0${resendTimer}` : resendTimer}`
                      ) : (
                        <span className="text-emerald-700">Didn&apos;t receive code?</span>
                      )}
                    </span>
                    <button
                      type="button"
                      disabled={!canResend || loading}
                      onClick={handleResend}
                      className="text-amber-700 hover:text-amber-800 disabled:text-slate-400 underline font-bold bg-transparent border-none cursor-pointer disabled:cursor-not-allowed"
                    >
                      Resend OTP
                    </button>
                  </div>

                  {/* Verify Button */}
                  <button
                    type="button"
                    onClick={() => triggerVerify(otpValues.join(""))}
                    disabled={loading || otpValues.some((d) => !d)}
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-600 hover:to-amber-700 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg shadow-amber-500/25 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] border-none"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                        <span className="text-slate-950 font-black">Verifying Code...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-slate-950 font-black">VERIFY OTP &amp; CONTINUE</span>
                        <ArrowRight className="w-4 h-4 text-slate-950" />
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* STEP 2: PROFILE & PASSWORD COMPLETION */}
              {step === "register" && (
                <div className="space-y-4 font-outfit animate-fade-in">
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                        ✓
                      </div>
                      <div>
                        <p className="text-xs font-black text-emerald-950">
                          {authMode === "phone" ? "Mobile Number Verified" : "Google Mail Verified"}
                        </p>
                        <p className="text-[11px] font-bold text-emerald-700">{activeIdentifier}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("input")}
                      className="text-[11px] text-emerald-800 hover:text-emerald-950 font-bold underline bg-transparent border-none cursor-pointer"
                    >
                      Change
                    </button>
                  </div>

                  <form onSubmit={handleCompleteRegistration} className="space-y-3.5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium"
                          autoFocus
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        {authMode === "email" ? (
                          <div className="w-full pl-10 pr-3 py-2.5 bg-slate-100 border border-emerald-300 rounded-xl text-xs sm:text-sm text-slate-900 font-bold flex items-center justify-between select-none">
                            <span className="truncate">{activeIdentifier}</span>
                            <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md shrink-0">
                              Verified
                            </span>
                          </div>
                        ) : (
                          <input
                            type="email"
                            required
                            value={secondaryContact}
                            onChange={(e) => setSecondaryContact(e.target.value)}
                            placeholder="e.g. rahul.sharma@gmail.com"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium"
                          />
                        )}
                      </div>
                    </div>

                    {/* Mobile / WhatsApp Number */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile / WhatsApp Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        {authMode === "phone" ? (
                          <div className="w-full pl-10 pr-3 py-2.5 bg-slate-100 border border-emerald-300 rounded-xl text-xs sm:text-sm text-slate-900 font-bold flex items-center justify-between select-none">
                            <span>{activeIdentifier}</span>
                            <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md shrink-0">
                              Verified
                            </span>
                          </div>
                        ) : (
                          <input
                            type="tel"
                            required
                            value={secondaryContact}
                            onChange={(e) => setSecondaryContact(e.target.value)}
                            placeholder="e.g. +91 98765 43210"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium"
                          />
                        )}
                      </div>
                    </div>

                    {/* Password & Confirm Password */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Password <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                            <Lock className="w-4 h-4" />
                          </div>
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 6 chars"
                            className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Confirm Password <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                            <Lock className="w-4 h-4" />
                          </div>
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            required
                            minLength={6}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter password"
                            className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer"
                          >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Terms & Conditions Checkbox */}
                    <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
                      <input
                        type="checkbox"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded-md text-amber-600 focus:ring-amber-500 border-slate-300 accent-amber-600 cursor-pointer"
                      />
                      <span className="text-xs text-slate-600">
                        I agree to SFM Travels{" "}
                        <span className="font-bold text-slate-900">Terms of Service</span> and acknowledge the{" "}
                        <button
                          type="button"
                          onClick={() => navigateTo("/privacy-policy")}
                          className="font-bold text-amber-600 hover:underline bg-transparent border-none p-0 cursor-pointer inline"
                        >
                          Privacy Policy
                        </button>
                        . No spam guaranteed.
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black py-3.5 px-6 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/25 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed uppercase tracking-wider hover:scale-[1.01] active:scale-[0.99] border-none"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                          <span>Creating Traveler Account...</span>
                        </span>
                      ) : (
                        <>
                          <span>REGISTER &amp; GO TO USER PANEL</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}

              {/* Dedicated Login Action for Existing Users */}
              {step !== "register" && (
                <div className="pt-1 text-center space-y-3 font-outfit">
                  <div className="relative my-2 text-center">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200" />
                    </div>
                    <span className="relative bg-white px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Already have an account?
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setLoginMethod("password_login");
                      setErrorMsg("");
                      setSuccessMsg("");
                    }}
                    className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-slate-900/15 hover:scale-[1.01] active:scale-[0.99] border-none uppercase tracking-wider"
                  >
                    <User className="w-4 h-4 text-amber-400" />
                    <span>Log In to Your Traveler Account</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Direct Help / Quick Enquiry */}
          {step !== "success" && (
            <div className="pt-2 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500 font-outfit">
                Need instant custom booking without registering?{" "}
                <button
                  type="button"
                  onClick={() => navigateTo("/#enquiry")}
                  className="text-amber-600 hover:underline font-bold bg-transparent border-none p-0 cursor-pointer inline"
                >
                  Quick Enquiry →
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (!isModal) {
    return cardContent;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-md animate-fade-in font-outfit"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      {cardContent}
    </div>
  );
}

export function AuthModal() {
  return <AuthExperienceCard isModal={true} />;
}
