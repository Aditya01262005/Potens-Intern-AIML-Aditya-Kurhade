import { createContext, useContext, useState, useCallback } from "react";
import translations from "../data/translations";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [darkMode, setDarkMode] = useState(true);
  const [lowBandwidth, setLowBandwidth] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const t = useCallback((key) => translations[lang]?.[key] ?? key, [lang]);

  const toggleLang = useCallback(() => setLang((l) => (l === "en" ? "hi" : "en")), []);
  const toggleDark = useCallback(() => setDarkMode((d) => !d), []);
  const toggleBandwidth = useCallback(() => setLowBandwidth((b) => !b), []);
  const login = useCallback(() => setIsAuthenticated(true), []);
  const logout = useCallback(() => setIsAuthenticated(false), []);

  return (
    <AppContext.Provider
      value={{ lang, darkMode, lowBandwidth, isAuthenticated, t, toggleLang, toggleDark, toggleBandwidth, login, logout }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
