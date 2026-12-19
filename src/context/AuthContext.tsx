import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

export interface TravelerUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  memberId: string;
  role: string;
  preferredDestinations?: string[];
  travelStyle?: string;
  savedWishlist?: string[];
  createdAt?: string;
  lastLoginAt?: string;
}

export interface UserEnquiry {
  _id: string;
  fullName: string;
  phone: string;
  email?: string;
  destination: string;
  message?: string;
  travelDate?: string;
  travellers?: string;
  source?: string;
  status: "new" | "in_progress" | "contacted" | "closed";
  voucherCode?: string;
  discountAmount?: number;
  createdAt: string;
}

interface RegisterData {
  fullName: string;
  email: string;
  phone: string;
  password?: string;
  confirmPassword?: string;
}

interface LoginData {
  identifier: string; // email, phone, or memberId
  password?: string;
}

interface AuthContextType {
  user: TravelerUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalInitialMode: "phone" | "email";
  authModalInitialTab: "otp_flow" | "password_login";
  openAuthModal: (defaultMode?: "phone" | "email", initialTab?: "otp_flow" | "password_login") => void;
  closeAuthModal: () => void;
  sendOtp: (
    identifier: string,
    type?: "phone" | "email"
  ) => Promise<{
    success: boolean;
    isExistingUser?: boolean;
    smsSent?: boolean;
    emailSent?: boolean;
    debugOtp?: string;
    whatsappUrl?: string;
    message?: string;
    error?: string;
  }>;
  verifyOtp: (
    identifier: string,
    otp: string
  ) => Promise<{
    success: boolean;
    isNewUser?: boolean;
    user?: TravelerUser;
    message?: string;
    error?: string;
  }>;
  registerWithOtp: (data: {
    fullName: string;
    email: string;
    phone: string;
    travelStyle?: string;
    preferredDestinations?: string[];
    password?: string;
    confirmPassword?: string;
    authProvider?: "phone_otp" | "email_otp" | "password";
  }) => Promise<{ success: boolean; user?: TravelerUser; error?: string }>;
  login: (data: LoginData) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<TravelerUser>) => Promise<{ success: boolean; error?: string }>;
  fetchUserEnquiries: () => Promise<UserEnquiry[]>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_STORAGE_KEY = "sfm_traveler_account";
const TOKEN_STORAGE_KEY = "sfm_traveler_token";
const ENQUIRIES_STORAGE_KEY = "sfm_user_local_enquiries";

// Determine API base URL
export const getAuthApiBase = () => {
  if (typeof window !== "undefined") {
    // If running on localhost or 127.0.0.1, check if local backend (port 5000) or remote is configured
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      const customLocal = (import.meta.env["VITE_LOCAL_API_URL"] as string | undefined) || "";
      if (customLocal) return customLocal;
      return "http://localhost:5000";
    }
    if ((window as unknown as { __SFM_API_URL__?: string }).__SFM_API_URL__) {
      return (window as unknown as { __SFM_API_URL__?: string }).__SFM_API_URL__!;
    }
  }
  const envUrl = (import.meta.env["VITE_API_URL"] as string | undefined) || "";
  if (envUrl && !envUrl.includes("api.sfmtravels")) return envUrl;
  return "https://sfm-backend-5skx.onrender.com";
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<TravelerUser | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = localStorage.getItem(USER_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalInitialMode, setAuthModalInitialMode] = useState<"phone" | "email">("phone");
  const [authModalInitialTab, setAuthModalInitialTab] = useState<"otp_flow" | "password_login">("otp_flow");

  const openAuthModal = useCallback((defaultMode?: "phone" | "email", initialTab?: "otp_flow" | "password_login") => {
    setAuthModalInitialMode(defaultMode || "phone");
    setAuthModalInitialTab(initialTab || "otp_flow");
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  // Send OTP (Mobile SMS or Gmail/Email)
  const sendOtp = useCallback(async (identifier: string, type?: "phone" | "email") => {
    setIsLoading(true);
    const apiBase = getAuthApiBase();
    try {
      const res = await fetch(`${apiBase}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, type }),
      });
      const data = await res.json().catch(() => null);
      setIsLoading(false);
      if (res.ok && data?.success) {
        return {
          success: true,
          isExistingUser: data.isExistingUser,
          smsSent: data.smsSent,
          emailSent: data.emailSent,
          debugOtp: data.debugOtp,
          whatsappUrl: data.whatsappUrl,
          message: data.message,
        };
      }
      return { success: false, error: data?.error || "Failed to send OTP." };
    } catch (err: unknown) {
      console.warn("[sendOtp API Error]:", err);
      setIsLoading(false);
      return {
        success: false,
        error: "Unable to reach the authentication server. Please ensure the backend server is running.",
      };
    }
  }, []);

  // Verify OTP (Automatic login if existing user in MongoDB Atlas, or proceed to registration)
  const verifyOtp = useCallback(async (identifier: string, otp: string) => {
    setIsLoading(true);
    const apiBase = getAuthApiBase();
    try {
      const res = await fetch(`${apiBase}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, otp }),
      });
      const data = await res.json().catch(() => null);
      setIsLoading(false);
      if (res.ok && data?.success) {
        if (!data.isNewUser && data.user) {
          setUser(data.user);
          setToken(data.token || null);
        }
        return {
          success: true,
          isNewUser: data.isNewUser,
          user: data.user,
          message: data.message,
        };
      }
      return { success: false, error: data?.error || "Invalid OTP entered." };
    } catch (err: unknown) {
      console.warn("[verifyOtp API Error]:", err);
      setIsLoading(false);
      return {
        success: false,
        error: "Unable to reach the verification server. Please try again.",
      };
    }
  }, []);

  // Register user in MongoDB Atlas after OTP verified
  const registerWithOtp = useCallback(async (data: {
    fullName: string;
    email: string;
    phone: string;
    travelStyle?: string;
    preferredDestinations?: string[];
    password?: string;
    confirmPassword?: string;
    authProvider?: "phone_otp" | "email_otp" | "password";
  }) => {
    setIsLoading(true);
    const apiBase = getAuthApiBase();
    try {
      const res = await fetch(`${apiBase}/api/auth/register-otp-verified`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => null);
      setIsLoading(false);
      if (res.ok && json?.success && json.user) {
        setUser(json.user);
        setToken(json.token || null);
        return { success: true, user: json.user };
      }
      return { success: false, error: json?.error || "Registration failed." };
    } catch (err: unknown) {
      console.warn("[registerWithOtp API Error]:", err);
      setIsLoading(false);
      return {
        success: false,
        error: "Unable to save your account to the database. Please check your connection and try again.",
      };
    }
  }, []);

  // Sync state to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }, [token]);

  // Verify existing session token against MongoDB Atlas on initial mount
  useEffect(() => {
    if (!token) return;
    if (token.startsWith("sfm_local_token_") || token.startsWith("sfm_demo_token_") || user?.id?.startsWith("local_usr_")) {
      setUser(null);
      setToken(null);
      return;
    }
    const apiBase = getAuthApiBase();
    fetch(`${apiBase}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json().catch(() => null).then((json) => ({ ok: res.ok, status: res.status, json })))
      .then(({ ok, status, json }) => {
        if (ok && json?.authenticated && json.user) {
          setUser(json.user);
        } else if (status === 401 || status === 404) {
          setUser(null);
          setToken(null);
        }
      })
      .catch(() => {});
  }, []);

  // Register (Persisted directly in MongoDB Atlas 'registered_users' collection)
  const register = useCallback(async (data: RegisterData) => {
    setIsLoading(true);
    const apiBase = getAuthApiBase();

    try {
      const res = await fetch(`${apiBase}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => null);
      setIsLoading(false);

      if (res.ok && json?.success && json.user) {
        setUser(json.user);
        setToken(json.token || null);
        return { success: true };
      }

      return { success: false, error: json?.error || "Registration failed. Please try again." };
    } catch (apiErr) {
      console.warn("[Register API Error]:", apiErr);
      setIsLoading(false);
      return {
        success: false,
        error: "Unable to connect to the registration server. Please ensure the backend & database are online.",
      };
    }
  }, []);

  // Login (Verified against MongoDB Atlas 'registered_users' collection)
  const login = useCallback(async (data: LoginData) => {
    setIsLoading(true);
    const apiBase = getAuthApiBase();

    try {
      const res = await fetch(`${apiBase}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => null);
      setIsLoading(false);

      if (res.ok && json?.success && json.user) {
        setUser(json.user);
        setToken(json.token || null);
        return { success: true };
      }

      return {
        success: false,
        error: json?.error || "Account not found or invalid password. Please check your credentials.",
      };
    } catch (apiErr) {
      console.warn("[Login API Error]:", apiErr);
      setIsLoading(false);
      return {
        success: false,
        error: "Unable to reach the login server. Please ensure the backend & database are running.",
      };
    }
  }, []);

  // Logout
  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    window.history.pushState({}, "", "/login");
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);

  // Update Profile
  const updateProfile = useCallback(
    async (updates: Partial<TravelerUser>) => {
      if (!user) return { success: false, error: "Not authenticated" };

      const updated = { ...user, ...updates };
      setUser(updated);

      // Attempt to sync with backend
      const apiBase = getAuthApiBase();
      try {
        await fetch(`${apiBase}/api/auth/profile`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
          body: JSON.stringify({
            userId: user.id,
            email: user.email,
            ...updates,
          }),
        });
      } catch (err) {
        console.warn("[Profile Sync Notice]:", err);
      }

      return { success: true };
    },
    [user, token]
  );

  // Fetch enquiries associated with this user
  const fetchUserEnquiries = useCallback(async (): Promise<UserEnquiry[]> => {
    if (!user) return [];

    const apiBase = getAuthApiBase();
    let remoteEnquiries: UserEnquiry[] = [];

    // Try fetching from server
    try {
      const url = `${apiBase}/api/user/enquiries?email=${encodeURIComponent(
        user.email
      )}&phone=${encodeURIComponent(user.phone)}`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          remoteEnquiries = json.data;
        }
      }
    } catch (e) {
      console.warn("[Enquiry lookup notice]:", e);
    }

    // Filter and prune locally stored fallback enquiries
    let localEnquiries: UserEnquiry[] = [];
    try {
      const stored = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (stored) {
        localEnquiries = JSON.parse(stored);
      }
    } catch {
      localEnquiries = [];
    }

    // Filter local enquiries for current user
    const userLocal = localEnquiries.filter(
      (e) =>
        (e.email && e.email.toLowerCase() === user.email.toLowerCase()) ||
        (e.phone && e.phone === user.phone)
    );

    // If remote returned records, prune local records that already exist in remote
    let trulyOfflineLocal = userLocal;
    if (remoteEnquiries.length > 0) {
      trulyOfflineLocal = userLocal.filter((loc) => {
        const locTime = new Date(loc.createdAt).getTime();
        const alreadyInRemote = remoteEnquiries.some((rem) => {
          if (rem._id === loc._id) return true;
          const remTime = new Date(rem.createdAt).getTime();
          const sameDest =
            (rem.destination || "").trim().toLowerCase() ===
            (loc.destination || "").trim().toLowerCase();
          const timeDiff = Math.abs(remTime - locTime);
          return sameDest && timeDiff < 60 * 60 * 1000;
        });
        return !alreadyInRemote;
      });

      // Automatically prune resolved local duplicates from localStorage
      try {
        const otherUsersLocal = localEnquiries.filter(
          (e) =>
            e.email?.toLowerCase() !== user.email.toLowerCase() &&
            e.phone !== user.phone
        );
        localStorage.setItem(
          ENQUIRIES_STORAGE_KEY,
          JSON.stringify([...otherUsersLocal, ...trulyOfflineLocal])
        );
      } catch (_) {}
    }

    // Combine remote (preferred) + truly offline local
    const combined = [...remoteEnquiries, ...trulyOfflineLocal];

    // Final robust deduplication by destination + phone within 30-minute window
    const deduped: UserEnquiry[] = [];
    for (const item of combined) {
      const itemTime = new Date(item.createdAt).getTime();
      const isDuplicate = deduped.some((existing) => {
        if (existing._id === item._id) return true;
        const exTime = new Date(existing.createdAt).getTime();
        const sameDest =
          (existing.destination || "").trim().toLowerCase() ===
          (item.destination || "").trim().toLowerCase();
        return sameDest && Math.abs(exTime - itemTime) < 30 * 60 * 1000;
      });
      if (!isDuplicate) {
        deduped.push(item);
      }
    }

    deduped.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return deduped;
  }, [user]);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user),
    isLoading,
    isAuthModalOpen,
    authModalInitialMode,
    authModalInitialTab,
    openAuthModal,
    closeAuthModal,
    sendOtp,
    verifyOtp,
    registerWithOtp,
    login,
    register,
    logout,
    updateProfile,
    fetchUserEnquiries,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
