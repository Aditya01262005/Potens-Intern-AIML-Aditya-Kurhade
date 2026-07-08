import { useState, useCallback, useMemo, useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { ToastProvider, useToast } from "./context/ToastContext";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import LoginScreen from "./components/LoginScreen";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import ActionItems from "./components/ActionItems";
import AnomaliesPanel from "./components/AnomaliesPanel";
import LiveCounter from "./components/LiveCounter";
import KeyboardHelp from "./components/KeyboardHelp";
import { actionItems, anomalies, liveMetrics, summaryStats } from "./data/mockData";

function BootScreen({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setFading(true), 1200);
    const timer2 = setTimeout(onComplete, 1700);
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, [onComplete]);

  return (
    <div className={`boot-screen ${fading ? "fade-out" : ""}`}>
      <div className="text-xl font-bold mb-4">COCKPIT OS v2.0</div>
      <div className="w-64">
        <div className="typing-text text-sm">INITIALIZING SYSTEMS...</div>
      </div>
    </div>
  );
}

function Dashboard() {
  const { darkMode, lowBandwidth, toggleLang, toggleDark, toggleBandwidth, t } = useApp();
  const { addToast } = useToast();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [stats, setStats] = useState(summaryStats);
  const [booting, setBooting] = useState(true);

  // Action handler for approve/hold from keyboard
  const handleItemAction = useCallback(
    (id, action) => {
      // Show toast
      addToast(`Item ${id} was ${action === 'approved' ? t('approved') : t('onHold')}`, action === 'approved' ? 'success' : 'warning');
      
      // Update summary stats
      setStats((prev) => ({
        ...prev,
        totalPending: Math.max(0, prev.totalPending - 1),
        resolvedToday: action === "approved" ? prev.resolvedToday + 1 : prev.resolvedToday,
      }));
    },
    [addToast, t]
  );

  // Keyboard shortcut handlers
  const handlers = useMemo(
    () => ({
      j: () => setSelectedIndex((i) => Math.min(i + 1, actionItems.length - 1)),
      k: () => setSelectedIndex((i) => Math.max(i - 1, 0)),
      a: () => {
        const item = actionItems[selectedIndex];
        if (item && ActionItems.handleAction && !ActionItems.actioned?.[item.id]) {
          ActionItems.handleAction(item.id, "approved");
          handleItemAction(item.id, "approved");
        }
      },
      h: () => {
        const item = actionItems[selectedIndex];
        if (item && ActionItems.handleAction && !ActionItems.actioned?.[item.id]) {
          ActionItems.handleAction(item.id, "hold");
          handleItemAction(item.id, "hold");
        }
      },
      d: () => toggleDark(),
      l: () => toggleLang(),
      b: () => toggleBandwidth(),
    }),
    [selectedIndex, toggleDark, toggleLang, toggleBandwidth, handleItemAction]
  );

  useKeyboardShortcuts(handlers);

  // Current time for "last synced"
  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div
      className={`min-h-screen transition-colors duration-300 bg-cockpit-grid ${
        darkMode ? "dark bg-surface-900 text-slate-100" : "light bg-surface-50 text-slate-900"
      }`}
    >
      {booting && <BootScreen onComplete={() => setBooting(false)} />}
      {!lowBandwidth && !booting && <div className="scanlines-overlay" />}
      
      <div className={`relative z-10 mx-auto max-w-[1440px] ${!booting ? "animate-fade-in" : "opacity-0"}`}>
        <Header />

        <main className="px-6 pb-8 lg:px-8">
          {/* Summary cards */}
          <div className="mb-6 animate-fade-in delay-100">
            <SummaryCards stats={stats} />
          </div>

          {/* Main grid: 2-column on desktop */}
          <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            {/* Left column: Action items + Anomalies */}
            <div className="space-y-6">
              <div className="animate-fade-in delay-200">
                <ActionItems
                  items={actionItems}
                  selectedIndex={selectedIndex}
                  onAction={handleItemAction}
                />
              </div>
              <div className="animate-fade-in delay-300">
                <AnomaliesPanel anomalies={anomalies} />
              </div>
            </div>

            {/* Right column: Live counter + Keyboard help */}
            <div className="space-y-6">
              <div className="animate-fade-in delay-200">
                <LiveCounter initialMetrics={liveMetrics} />
              </div>
              {!lowBandwidth && (
                <div className="animate-fade-in delay-400">
                  <KeyboardHelp />
                </div>
              )}
            </div>
          </div>

          {/* Footer sync info */}
          <div className={`mt-8 mb-4 flex items-center justify-center gap-2 text-xs font-medium ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            {useApp().t("lastUpdated")}: {now} — Secure connection
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const { isAuthenticated } = useApp();
  
  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <ToastProvider>
      <Dashboard />
    </ToastProvider>
  );
}

// Wrapper for context
export function Root() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}
