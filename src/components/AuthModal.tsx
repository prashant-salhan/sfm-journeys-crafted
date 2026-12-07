import { useState, useEffect, useRef, type FormEvent, type ClipboardEvent, type KeyboardEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import { CountryCodeSelector, DEFAULT_COUNTRY, type CountryOption } from "@/components/CountryCodeSelector";
import sfmLogo from "@/assets/sfm-logo.png";
import sfmKashmir from "@/assets/sfm-kashmir.jpg";
import {
  X,
  Phone,
  Mail,
  Smartphone,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Lock,
  ChevronDown,
  Eye,
  EyeOff,
  MessageCircle,
  User,
  ShieldCheck,
} from "lucide-react";

export function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalInitialMode,
    sendOtp,
    verifyOtp,
    registerWithOtp,
    user,
  } = useAuth();

  // Country code state
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(DEFAULT_COUNTRY);

  // Mode: "phone" or "email"
  const [authMode, setAuthMode] = useState<"phone" | "email">("phone");

  // Flow Step: "input" | "otp" | "register" | "success"
  const [step, setStep] = useState<"input" | "otp" | "register" | "success">("input");

  // Inputs
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otpValues, setOtpValues] = useState<string[]>(["", "", "", "", "", ""]);
  const [fullName, setFullName] = useState("");
  const [secondaryContact, setSecondaryContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [travelStyle, setTravelStyle] = useState("Customized Vacation");

  // Status & feedback
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // OTP box refs
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Reset state on modal open
  useEffect(() => {
    if (isAuthModalOpen) {
      setAuthMode(authModalInitialMode || "phone");
      setStep("input");
      setErrorMsg("");
      setSuccessMsg("");
      setOtpValues(["", "", "", "", "", ""]);
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
    }
  }, [isAuthModalOpen, authModalInitialMode]);

  // Resend Countdown Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "otp" && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  if (!isAuthModalOpen) return null;

  // Active identifier
  const activeIdentifier =
    authMode === "phone"
      ? (phone.startsWith("+") ? phone.trim() : `${selectedCountry.dialCode}${phone.trim().replace(/\D/g, "")}`)
      : email.trim().toLowerCase();

  // Handle Send OTP
  const handleSendOtp = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (authMode === "phone") {
      const cleanDigits = phone.replace(/\D/g, "");
      if (cleanDigits.length < 7) {
        setErrorMsg("Please enter a valid mobile number (at least 7 digits).");
        return;
      }
    } else {
      if (!email.includes("@") || !email.includes(".")) {
        setErrorMsg("Please enter a valid Google Mail or Email address.");
        return;
      }
    }

    setLoading(true);
    const result = await sendOtp(activeIdentifier, authMode);
    setLoading(false);

    if (result.success) {
      setStep("otp");
      setResendTimer(30);
      setCanResend(false);
      setOtpValues(["", "", "", "", "", ""]);
      setSuccessMsg(result.message || `OTP sent to ${activeIdentifier}`);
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
      setResendTimer(30);
      setCanResend(false);
      setSuccessMsg(`A new OTP has been sent to ${activeIdentifier}`);
    } else {
      setErrorMsg(result.error || "Failed to resend OTP.");
    }
  };

  // Handle Individual OTP Input
  const handleOtpChange = (index: number, val: string) => {
    const char = val.slice(-1);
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
      newVals[i] = paste[i];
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
    setLoading(true);
    const result = await verifyOtp(activeIdentifier, code);
    setLoading(false);

    if (result.success) {
      if (result.isNewUser) {
        setStep("register");
        setPassword("");
        setConfirmPassword("");
        if (authMode === "phone") {
          setSecondaryContact("");
        } else {
          setSecondaryContact("");
        }
      } else {
        setStep("success");
        setTimeout(() => {
          closeAuthModal();
        }, 1400);
      }
    } else {
      setErrorMsg(result.error || "Invalid OTP code. Please check and try again.");
    }
  };

  // Handle Final Registration Submit (For New Users with Password & Confirm Password)
  const handleCompleteRegistration = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    let userEmail = authMode === "email" ? activeIdentifier : secondaryContact.trim();
    let userPhone = authMode === "phone" ? activeIdentifier : secondaryContact.trim();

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
      email: userEmail.toLowerCase(),
      phone: userPhone,
      password,
      confirmPassword,
      travelStyle,
      preferredDestinations: ["Kashmir", "Dubai", "Goa"],
    });
    setLoading(false);

    if (res.success) {
      setStep("success");
      setTimeout(() => {
        closeAuthModal();
      }, 1500);
    } else {
      setErrorMsg(res.error || "Failed to complete registration.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fade-in font-outfit"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#182126] rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden border border-slate-700/60 flex flex-col md:flex-row max-h-[92vh]">
        {/* Close Button */}
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-md border border-white/10 shadow-lg border-none"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* ============================================================= */}
        {/* LEFT COLUMN: Member Login Form (Pinterest Charcoal Aesthetic) */}
        {/* ============================================================= */}
        <div className="w-full md:w-[50%] bg-[#1a2226] p-6 sm:p-9 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Header */}
            <div className="mb-5">
              <h2 className="text-2xl sm:text-3xl font-black text-[#ff7070] tracking-tight">Member Login</h2>
              <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Please fill in your basic info</p>
            </div>

            {/* Error & Feedback Messages */}
            {errorMsg && (
              <div className="mb-4 p-3 rounded-full bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs font-semibold flex items-center gap-2 animate-shake">
                <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 ml-1" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && !errorMsg && (
              <div className="mb-4 p-3 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-xs font-semibold flex items-center gap-2 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-1" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* STEP 1: ENTER MOBILE NUMBER OR EMAIL */}
            {/* ------------------------------------------------------------- */}
            {step === "input" && (
              <form onSubmit={handleSendOtp} className="space-y-4">
                {/* Method Selector: Mobile Phone vs Google Mail / Email */}
                <div className="flex items-center bg-[#13191c] p-1 rounded-full mb-4 border border-slate-700/60">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("phone");
                      setErrorMsg("");
                    }}
                    className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border-none ${
                      authMode === "phone"
                        ? "bg-[#253036] text-[#ff7070] shadow-sm"
                        : "bg-transparent text-slate-400 hover:text-white"
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5 text-[#ff7070]" />
                    <span>Mobile SMS</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("email");
                      setErrorMsg("");
                    }}
                    className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border-none ${
                      authMode === "email"
                        ? "bg-[#253036] text-[#ff7070] shadow-sm"
                        : "bg-transparent text-slate-400 hover:text-white"
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5 text-teal-300" />
                    <span>Google Mail</span>
                  </button>
                </div>

                {authMode === "phone" ? (
                  /* Mobile Phone Input with Country Code Selector */
                  <div>
                    <div className="flex items-center rounded-full bg-[#1e272c] border border-slate-700/80 focus-within:border-[#ff7070] focus-within:ring-2 focus-within:ring-[#ff7070]/20 overflow-hidden transition-all shadow-inner">
                      <CountryCodeSelector
                        selectedCountry={selectedCountry}
                        onSelectCountry={(c) => {
                          setSelectedCountry(c);
                          setErrorMsg("");
                        }}
                        dark={true}
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 15))}
                        placeholder={selectedCountry.formatHint ? `Enter mobile (${selectedCountry.formatHint})` : "Enter mobile number"}
                        className="w-full px-4 py-3 text-sm font-bold text-white placeholder:text-slate-500 bg-transparent focus:outline-none"
                        maxLength={15}
                        autoFocus
                      />
                    </div>
                  </div>
                ) : (
                  /* Email / Gmail Input */
                  <div>
                    <div className="flex items-center rounded-full bg-[#1e272c] border border-slate-700/80 focus-within:border-[#ff7070] focus-within:ring-2 focus-within:ring-[#ff7070]/20 overflow-hidden px-4 py-3 transition-all shadow-inner">
                      <Mail className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. marj.navasca@gmail.com"
                        className="w-full text-sm font-bold text-white placeholder:text-slate-500 bg-transparent focus:outline-none"
                        autoFocus
                      />
                    </div>
                  </div>
                )}

                {/* Iconic Pinterest Gradient Pill Button (Coral to Seafoam Teal) */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-3 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff8477] to-[#5eead4] hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 text-white font-black text-sm tracking-widest uppercase transition-all shadow-lg shadow-[#ff6b6b]/25 cursor-pointer flex items-center justify-center gap-2 border-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span className="text-white font-black">Sending OTP...</span>
                    </>
                  ) : (
                    <span className="text-white font-black">LOGIN</span>
                  )}
                </button>

                {/* Footer Sub-actions */}
                <div className="flex items-center justify-between pt-2 px-1 text-xs">
                  <span className="text-slate-500">Fast & Secure OTP</span>
                  <button
                    type="button"
                    onClick={() => {
                      closeAuthModal();
                      window.history.pushState({}, "", "/login");
                      window.dispatchEvent(new PopStateEvent("popstate"));
                    }}
                    className="text-slate-400 hover:text-slate-200 italic transition-colors bg-transparent border-none cursor-pointer"
                  >
                    Forget Password?
                  </button>
                </div>

                {/* Direct Login Button for already registered users */}
                <div className="pt-4 mt-2 border-t border-slate-800 text-center">
                  <p className="text-xs text-slate-400 font-medium">
                    Already registered?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        closeAuthModal();
                        window.history.pushState({}, "", "/login");
                        window.dispatchEvent(new PopStateEvent("popstate"));
                      }}
                      className="text-[#5eead4] hover:underline font-bold bg-transparent border-none p-0 inline cursor-pointer"
                    >
                      Log in to your account
                    </button>
                  </p>
                </div>
              </form>
            )}

            {/* ------------------------------------------------------------- */}
            {/* STEP 2: ENTER OTP */}
            {/* ------------------------------------------------------------- */}
            {step === "otp" && (
              <div className="space-y-4 animate-fade-in">
                <div className="flex items-center gap-2 mb-1">
                  <button
                    type="button"
                    onClick={() => setStep("input")}
                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <h3 className="text-lg font-black text-white">
                    Verify {authMode === "phone" ? "Mobile Number" : "Email"}
                  </h3>
                </div>

                <p className="text-xs text-slate-400 leading-normal">
                  Enter the 6-digit OTP code sent to{" "}
                  <strong className="text-white font-bold">{activeIdentifier}</strong>.
                  <button
                    type="button"
                    onClick={() => setStep("input")}
                    className="ml-2 text-[#5eead4] hover:underline font-bold bg-transparent border-none cursor-pointer"
                  >
                    Edit
                  </button>
                </p>

                {/* Real SMS Delivery Notification Card */}
                <div className="p-4 rounded-2xl bg-[#1e272c] border border-slate-700/80 text-slate-300 space-y-2 text-left shadow-inner">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black text-[#ff7070]">
                      <Smartphone className="w-4 h-4 text-[#ff7070] shrink-0" />
                      <span>OTP Sent via SMS</span>
                    </span>
                    <span className="text-[10px] font-bold bg-[#ff7070]/20 text-[#ff8888] px-2.5 py-0.5 rounded-full border border-[#ff7070]/30">
                      Mobile SMS Inbox
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-outfit">
                    A 6-digit verification code with our <strong>Welcome to SFM Travels</strong> message has been dispatched directly to the SMS inbox of <strong className="text-white font-mono">{activeIdentifier}</strong>.
                  </p>
                  <p className="text-[11px] text-teal-300 font-medium">
                    Please check your text messages / SMS inbox and enter the 6-digit code below.
                  </p>
                </div>

                {/* 6-Digit OTP Boxes */}
                <div className="flex items-center justify-between gap-2 sm:gap-2.5 my-3" onPaste={handleOtpPaste}>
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
                      className="w-10 sm:w-12 h-12 text-center text-lg sm:text-xl font-black text-white bg-[#1e272c] border-2 border-slate-700 focus:border-[#ff7070] rounded-xl focus:outline-none transition-all shadow-inner"
                    />
                  ))}
                </div>

                {/* Timer & Resend */}
                <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                  <span>
                    {resendTimer > 0 ? (
                      `Resend OTP in 00:${resendTimer < 10 ? `0${resendTimer}` : resendTimer}`
                    ) : (
                      <span className="text-teal-300">Didn't receive code?</span>
                    )}
                  </span>
                  <button
                    type="button"
                    disabled={!canResend || loading}
                    onClick={handleResend}
                    className="text-[#5eead4] hover:underline disabled:text-slate-600 underline font-bold bg-transparent border-none cursor-pointer disabled:cursor-not-allowed"
                  >
                    Resend OTP
                  </button>
                </div>

                {/* Verify Button */}
                <button
                  type="button"
                  onClick={() => triggerVerify(otpValues.join(""))}
                  disabled={loading || otpValues.some((d) => !d)}
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff8477] to-[#5eead4] hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 text-white font-black text-sm tracking-widest uppercase transition-all shadow-lg shadow-[#ff6b6b]/25 cursor-pointer flex items-center justify-center gap-2 border-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span className="text-white font-black">Verifying...</span>
                    </>
                  ) : (
                    <span className="text-white font-black">VERIFY & PROCEED</span>
                  )}
                </button>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* STEP 3: NEW USER REGISTRATION & PASSWORD SETUP */}
            {/* ------------------------------------------------------------- */}
            {step === "register" && (
              <form onSubmit={handleCompleteRegistration} className="space-y-3 animate-fade-in">
                <div className="mb-2">
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-300 text-[11px] font-bold mb-1 border border-teal-500/20">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                    <span>{authMode === "phone" ? "Mobile Verified" : "Gmail Verified"}</span>
                  </div>
                  <h3 className="text-lg font-black text-white">Set Password & Register</h3>
                  <p className="text-xs text-slate-400">
                    Create a password to complete your account registration and store your traveler profile.
                  </p>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-xs font-black text-slate-400 tracking-wide uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Prashant Sharma"
                    className="w-full px-4 py-2.5 text-sm font-bold text-white bg-[#1e272c] border border-slate-700/80 rounded-full focus:border-[#ff7070] focus:outline-none transition-all"
                    autoFocus
                  />
                </div>

                {/* Secondary Contact */}
                <div>
                  <label className="block text-xs font-black text-slate-400 tracking-wide uppercase mb-1">
                    {authMode === "phone" ? "Email Address (For Vouchers & Tickets) *" : "Mobile Number (For WhatsApp Updates) *"}
                  </label>
                  <input
                    type={authMode === "phone" ? "email" : "tel"}
                    required
                    value={secondaryContact}
                    onChange={(e) => setSecondaryContact(e.target.value)}
                    placeholder={authMode === "phone" ? "e.g. name@gmail.com" : "e.g. 9876543210"}
                    className="w-full px-4 py-2.5 text-sm font-bold text-white bg-[#1e272c] border border-slate-700/80 rounded-full focus:border-[#ff7070] focus:outline-none transition-all"
                  />
                </div>

                {/* Set Password */}
                <div>
                  <label className="block text-xs font-black text-slate-400 tracking-wide uppercase mb-1">
                    Set Password * <span className="text-[10px] text-slate-500 font-normal lowercase">(minimum 6 characters)</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full pl-4 pr-10 py-2.5 text-sm font-bold text-white bg-[#1e272c] border border-slate-700/80 rounded-full focus:border-[#ff7070] focus:outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white bg-transparent border-none cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Re-enter Password (Confirm Password) */}
                <div>
                  <label className="block text-xs font-black text-slate-400 tracking-wide uppercase mb-1">
                    Re-enter Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password to confirm"
                      className={`w-full pl-4 pr-10 py-2.5 text-sm font-bold text-white bg-[#1e272c] border rounded-full focus:outline-none transition-all ${
                        confirmPassword
                          ? password === confirmPassword
                            ? "border-emerald-500"
                            : "border-rose-400"
                          : "border-slate-700/80 focus:border-[#ff7070]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white bg-transparent border-none cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Preferred Holiday Style */}
                <div>
                  <label className="block text-xs font-black text-slate-400 tracking-wide uppercase mb-1">
                    Preferred Holiday Style
                  </label>
                  <select
                    value={travelStyle}
                    onChange={(e) => setTravelStyle(e.target.value)}
                    className="w-full px-4 py-2 text-xs font-bold text-white border border-slate-700/80 rounded-full focus:border-[#ff7070] focus:outline-none transition-all bg-[#1e272c]"
                  >
                    <option value="Customized Vacation">Customized Vacation (Couples & Families)</option>
                    <option value="Luxury & Villa Stays">Luxury & 5-Star Villa Stays</option>
                    <option value="Honeymoon & Romantic">Honeymoon & Romantic Escapes</option>
                    <option value="Adventure & Road Trips">Adventure & Hill Stations</option>
                    <option value="Corporate & Group Events">Corporate & Group Events</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading || (confirmPassword !== "" && password !== confirmPassword)}
                  className="w-full mt-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff8477] to-[#5eead4] hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 text-white font-black text-sm tracking-widest uppercase transition-all shadow-lg shadow-[#ff6b6b]/25 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2 border-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Saving Profile & Password...</span>
                    </>
                  ) : (
                    <span>SET PASSWORD & REGISTER</span>
                  )}
                </button>
              </form>
            )}

            {/* ------------------------------------------------------------- */}
            {/* STEP 4: SUCCESS / LOGGED IN CELEBRATION */}
            {/* ------------------------------------------------------------- */}
            {step === "success" && (
              <div className="py-8 text-center space-y-4 animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">
                    Welcome to SFM Travels!
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {user?.fullName ? `Hello, ${user.fullName}. Your account has been saved in the collection.` : "Your account is ready."}
                  </p>
                  {user?.memberId && (
                    <div className="inline-block mt-3 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-mono font-bold">
                      Member ID: {user.memberId}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ============================================================= */}
        {/* RIGHT COLUMN: Scenic Travel Twilight Visual (Pinterest Right) */}
        {/* ============================================================= */}
        <div className="w-full md:w-[50%] relative overflow-hidden flex flex-col justify-between p-7 sm:p-10 min-h-[380px] md:min-h-full border-t md:border-t-0 md:border-l border-slate-700/50">
          {/* Background Travel Dusk Image */}
          <img
            src={sfmKashmir}
            alt="Scenic Travel Lake and Mountains"
            className="absolute inset-0 w-full h-full object-cover select-none brightness-90"
          />
          {/* Atmospheric Dusk Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#141b1f]/85 via-[#182329]/75 to-[#101518]/92 backdrop-blur-[0.5px]" />

          {/* Top Brand Watermark */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 shadow-md">
              <img src={sfmLogo} alt="SFM Logo" className="w-5 h-5 object-contain" />
              <span className="text-[11px] font-bold text-slate-200 tracking-wider uppercase font-outfit">SFM Travels</span>
            </div>
          </div>

          {/* Center Social / Quick Sign-Up Content */}
          <div className="relative z-10 my-auto py-6 text-center">
            <h3 className="text-2xl sm:text-3xl font-black text-[#ff7070] tracking-tight">Sign Up</h3>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Using your social media account</p>

            {/* Three Circular Social Buttons (Gmail, WhatsApp, Mobile SMS) */}
            <div className="my-8 flex items-center justify-center gap-6 sm:gap-8">
              {/* Gmail / Google */}
              <button
                type="button"
                onClick={() => {
                  setAuthMode("email");
                  setStep("input");
                }}
                className="flex flex-col items-center gap-2 group cursor-pointer bg-transparent border-none"
              >
                <div className="w-14 h-14 rounded-full border border-teal-300/40 bg-[#162025]/85 backdrop-blur-md flex items-center justify-center text-teal-300 group-hover:border-[#ff7070] group-hover:text-[#ff7070] group-hover:scale-110 shadow-xl shadow-black/50 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white transition-colors">Gmail</span>
              </button>

              {/* WhatsApp Specialist */}
              <button
                type="button"
                onClick={() => window.open("https://wa.me/919711038584?text=Hi%20SFM%20Travels,%20I%20would%20like%20to%20plan%20my%20trip", "_blank")}
                className="flex flex-col items-center gap-2 group cursor-pointer bg-transparent border-none"
              >
                <div className="w-14 h-14 rounded-full border border-teal-300/40 bg-[#162025]/85 backdrop-blur-md flex items-center justify-center text-teal-300 group-hover:border-[#ff7070] group-hover:text-[#ff7070] group-hover:scale-110 shadow-xl shadow-black/50 transition-all">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white transition-colors">WhatsApp</span>
              </button>

              {/* Mobile SMS */}
              <button
                type="button"
                onClick={() => {
                  setAuthMode("phone");
                  setStep("input");
                }}
                className="flex flex-col items-center gap-2 group cursor-pointer bg-transparent border-none"
              >
                <div className="w-14 h-14 rounded-full border border-teal-300/40 bg-[#162025]/85 backdrop-blur-md flex items-center justify-center text-teal-300 group-hover:border-[#ff7070] group-hover:text-[#ff7070] group-hover:scale-110 shadow-xl shadow-black/50 transition-all">
                  <Smartphone className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white transition-colors">Mobile SMS</span>
              </button>
            </div>

            {/* Agreement / Terms Checkbox */}
            <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                id="terms-agree"
                defaultChecked
                className="w-3.5 h-3.5 rounded accent-[#ff7070] bg-[#1a2327] border-slate-600"
              />
              <label htmlFor="terms-agree" className="cursor-pointer select-none">
                By signing up i agree with{" "}
                <a
                  href="/terms-and-conditions"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#ff7070] hover:underline font-bold"
                >
                  terms
                </a>
                {" & "}
                <a
                  href="/privacy-policy"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#5eead4] hover:underline font-bold"
                >
                  privacy policy
                </a>
              </label>
            </div>
          </div>

          {/* Bottom Link */}
          <div className="relative z-10 flex items-center justify-between text-xs pt-3 border-t border-white/10">
            <span className="text-slate-400">SFM Traveler Club</span>
            <button
              type="button"
              onClick={() => {
                setAuthMode("phone");
                setStep("input");
              }}
              className="text-slate-300 hover:text-white font-medium underline bg-transparent border-none cursor-pointer"
            >
              Create account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
