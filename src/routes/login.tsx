import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, UserCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/Sections";
import { AuthExperienceCard } from "@/components/AuthModal";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

export function LoginPage() {
  const { isAuthenticated, user, logout } = useAuth();

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  if (isAuthenticated && user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        <Navbar onPlanTripClick={() => navigateTo("/#enquiry")} />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-600">
              <UserCheck className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 font-display">
                Already Logged In
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                You are currently signed in as <strong className="text-slate-900">{user.fullName}</strong> ({user.memberId}).
              </p>
            </div>
            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={() => navigateTo("/user-panel")}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 px-6 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Enter User Panel</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => logout()}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-6 rounded-xl transition-all cursor-pointer text-xs"
              >
                Sign Out & Switch Account
              </button>
            </div>
          </div>
        </main>
        <FooterSection />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 flex flex-col justify-between">
      <Navbar onPlanTripClick={() => navigateTo("/#enquiry")} />

      <main className="flex-1 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500 font-outfit">
            <button
              onClick={() => navigateTo("/")}
              className="hover:text-amber-600 transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="text-amber-700 font-bold">Traveler Login / Register</span>
          </div>

          <AuthExperienceCard isModal={false} initialTab="otp_flow" />
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
