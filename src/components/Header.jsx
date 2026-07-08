import { useApp } from "../context/AppContext";
import { Sun, Moon, Globe, Wifi, WifiOff, LayoutDashboard, User, LogOut } from "lucide-react";

export default function Header() {
  const { t, darkMode, lowBandwidth, toggleLang, toggleDark, toggleBandwidth, lang, logout } = useApp();

  // Get current time greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t("greeting") : hour < 17 ? (lang === "en" ? "Good Afternoon" : "शुभ दोपहर") : (lang === "en" ? "Good Evening" : "शुभ संध्या");

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 lg:px-8 border-b border-white/5 mb-6">
      {/* Left: Branding + Greeting */}
      <div className="flex items-center gap-4">
        <div className={`hidden sm:flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg`}>
          <LayoutDashboard size={20} className="text-white" />
        </div>
        <div>
          <p className={`text-xs font-medium uppercase tracking-wider ${darkMode ? "text-indigo-400" : "text-indigo-600"}`}>
            POTENS IT SERVICES • {greeting}
          </p>
          <h1 className={`text-2xl font-bold tracking-tight ${darkMode ? "text-white" : "text-slate-900"}`}>
            {t("dashboardTitle")}
          </h1>
        </div>
      </div>

      {/* Right: Controls & Profile */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Language toggle */}
        <button
          id="btn-language-toggle"
          onClick={toggleLang}
          className={`focus-ring flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
            darkMode
              ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
          }`}
          title={`Switch to ${lang === "en" ? "Hindi" : "English"}`}
        >
          <Globe size={16} />
          <span>{t("language")}</span>
          <span className="kbd ml-1">L</span>
        </button>

        {/* Low bandwidth toggle */}
        <button
          id="btn-bandwidth-toggle"
          onClick={toggleBandwidth}
          className={`focus-ring flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
            lowBandwidth
              ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
              : darkMode
              ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
          }`}
          title={t("lowBandwidth")}
        >
          {lowBandwidth ? <WifiOff size={16} /> : <Wifi size={16} />}
          {!lowBandwidth && <span className="hidden sm:inline">{t("lowBandwidth")}</span>}
          <span className="kbd ml-1">B</span>
        </button>

        {/* Dark mode toggle */}
        <button
          id="btn-dark-toggle"
          onClick={toggleDark}
          className={`focus-ring flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
            darkMode
              ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
          }`}
          title={darkMode ? t("lightMode") : t("darkMode")}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span className="hidden sm:inline">{darkMode ? t("lightMode") : t("darkMode")}</span>
          <span className="kbd ml-1">D</span>
        </button>

        {/* Divider */}
        <div className={`hidden sm:block w-px h-8 mx-2 ${darkMode ? "bg-slate-700" : "bg-slate-300"}`}></div>

        {/* User Profile */}
        <div className="hidden sm:flex items-center gap-3 ml-1">
          <div className="text-right">
            <p className={`text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>Ninad Sumant</p>
            <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Director of Ops</p>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${darkMode ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-600"}`}>
            <User size={20} />
          </div>
          <button 
            onClick={logout}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${darkMode ? "text-slate-400 hover:text-red-400 hover:bg-slate-800" : "text-slate-500 hover:text-red-500 hover:bg-slate-100"}`} 
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
