import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Check, Pause, ChevronRight, AlertCircle, ShieldAlert, Package, FileText, Users } from "lucide-react";

const categoryIcons = {
  finance: FileText,
  logistics: Package,
  onboarding: Users,
  inventory: Package,
  compliance: ShieldAlert,
};

const priorityConfig = {
  critical: { dot: "bg-red-500", badge: "bg-red-500/15 text-red-400 border-red-500/30" },
  high: { dot: "bg-amber-500", badge: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  medium: { dot: "bg-blue-500", badge: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
  low: { dot: "bg-slate-400", badge: "bg-slate-500/15 text-slate-400 border-slate-500/30" },
};

export default function ActionItems({ items, selectedIndex, onAction }) {
  const { t, darkMode, lowBandwidth } = useApp();
  const [actioned, setActioned] = useState({}); // { id: 'approved' | 'hold' }

  const handleAction = (id, action) => {
    setActioned((prev) => ({ ...prev, [id]: action }));
    if (onAction) onAction(id, action);
  };

  // Expose action handler for keyboard shortcuts
  ActionItems.handleAction = handleAction;
  ActionItems.actioned = actioned;

  const getTimeAgo = (timestamp) => {
    const mins = Math.round((Date.now() - timestamp) / 60000);
    if (mins < 60) return `${mins} ${t("agoMinutes")}`;
    return `${Math.round(mins / 60)} ${t("agoHours")}`;
  };

  return (
    <div
      className={`rounded-2xl border p-5 ${
        darkMode ? "border-slate-700/50 bg-slate-800/50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
            {t("actionItemsTitle")}
          </h2>
          <p className={`mt-0.5 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            {t("actionItemsSubtitle")}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <span className="kbd">J</span><span className="kbd">K</span>
          <span className={darkMode ? "text-slate-500" : "text-slate-400"}>{t("shortcutNav")}</span>
        </div>
      </div>

      <div className="space-y-2">
        {items.map((item, i) => {
          const Icon = categoryIcons[item.category] || AlertCircle;
          const prio = priorityConfig[item.priority];
          const status = actioned[item.id];
          const isSelected = selectedIndex === i;

          return (
            <div
              key={item.id}
              id={`action-item-${item.id}`}
              className={`group relative flex items-start gap-4 rounded-xl border p-4 transition-all duration-200
                ${isSelected ? "row-selected" : ""}
                ${!lowBandwidth ? "hover-glow-card" : ""}
                ${status === "approved"
                  ? darkMode
                    ? "border-emerald-500/30 bg-emerald-500/5"
                    : "border-emerald-300 bg-emerald-50"
                  : status === "hold"
                  ? darkMode
                    ? "border-amber-500/30 bg-amber-500/5"
                    : "border-amber-300 bg-amber-50"
                  : darkMode
                  ? "border-slate-700/50 bg-slate-800/30 hover:border-slate-600 hover:bg-slate-700/30"
                  : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white"
                }
              `}
            >
              {/* Priority dot */}
              {!lowBandwidth && (
                <div className="mt-1 flex flex-col items-center gap-1.5">
                  <div className={`h-2.5 w-2.5 rounded-full ${prio.dot} ${item.priority === "critical" ? "animate-pulse-dot" : ""}`} />
                  <Icon size={16} className={darkMode ? "text-slate-500" : "text-slate-400"} />
                </div>
              )}

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                    {item.id}
                  </span>
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${prio.badge}`}>
                    {t(item.priority)}
                  </span>
                  <span className={`ml-auto text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                    {getTimeAgo(item.timestamp)}
                  </span>
                </div>
                <h3 className={`mt-1 text-sm font-semibold leading-snug ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                  {item.title}
                </h3>
                <p className={`mt-0.5 text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                  {item.context}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-shrink-0 items-center gap-2">
                {status ? (
                  <span
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      status === "approved"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {status === "approved" ? <Check size={14} /> : <Pause size={14} />}
                    {status === "approved" ? t("approved") : t("onHold")}
                  </span>
                ) : (
                  <>
                    <button
                      onClick={() => handleAction(item.id, "approved")}
                      className={`focus-ring flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        darkMode
                          ? "bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25"
                          : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                      }`}
                      title={`${t("approve")} (A)`}
                    >
                      <Check size={14} />
                      {t("approve")}
                    </button>
                    <button
                      onClick={() => handleAction(item.id, "hold")}
                      className={`focus-ring flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        darkMode
                          ? "bg-amber-500/15 text-amber-400 hover:bg-amber-500/25"
                          : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                      }`}
                      title={`${t("hold")} (H)`}
                    >
                      <Pause size={14} />
                      {t("hold")}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
