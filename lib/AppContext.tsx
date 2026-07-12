import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { Language, Screen, AnalysisResult, UserProfile, CompareResult } from "@/lib/types";
import { translations } from "@/lib/translations";
import { getDemoReport } from "@/lib/analysisEngine";

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  dir: "rtl" | "ltr";
  t: (key: string, params?: Record<string, string | number>) => string;
  screen: Screen;
  navigate: (screen: Screen) => void;
  currentReport: AnalysisResult | null;
  setCurrentReport: (r: AnalysisResult | null) => void;
  currentCompare: CompareResult | null;
  setCurrentCompare: (r: CompareResult | null) => void;
  history: AnalysisResult[];
  saveToHistory: (r: AnalysisResult) => void;
  user: UserProfile | null;
  setUser: (u: UserProfile | null) => void;
  isPremium: boolean;
  scansUsed: number;
  incrementScans: () => void;
  showToast: (msg: string) => void;
  toast: string | null;
  pendingAction: (() => void) | null;
  setPendingAction: (a: (() => void) | null) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem("qarari-lang");
    return (saved as Language) || "ar";
  });
  const [screen, setScreen] = useState<Screen>("input");
  const [currentReport, setCurrentReport] = useState<AnalysisResult | null>(null);
  const [currentCompare, setCurrentCompare] = useState<CompareResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [scansUsed, setScansUsed] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    localStorage.setItem("qarari-lang", lang);
  }, [lang, dir]);

  const setLang = (l: Language) => setLangState(l);

  const t = useCallback((key: string, params?: Record<string, string | number>) => {
    let str = translations[lang][key] || translations.en[key] || key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, String(v));
      });
    }
    return str;
  }, [lang]);

  const navigate = useCallback((s: Screen) => {
    setScreen(s);
    window.scrollTo(0, 0);
  }, []);

  const saveToHistory = useCallback((r: AnalysisResult) => {
    setHistory((prev) => {
      if (prev.some((h) => h.id === r.id)) return prev;
      return [r, ...prev];
    });
  }, []);

  const incrementScans = useCallback(() => setScansUsed((s) => s + 1), []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const isPremium = user?.tier === "premium";

  return (
    <AppContext.Provider value={{
      lang, setLang, dir, t, screen, navigate,
      currentReport, setCurrentReport,
      currentCompare, setCurrentCompare,
      history, saveToHistory,
      user, setUser, isPremium,
      scansUsed, incrementScans,
      showToast, toast,
      pendingAction, setPendingAction,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export { getDemoReport };