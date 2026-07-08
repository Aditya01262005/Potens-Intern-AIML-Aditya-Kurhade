import { useApp } from "../context/AppContext";
import { Search, ExternalLink } from "lucide-react";

const severityConfig = {
  critical: {
    dot: "bg-red-500 animate-pulse-dot",
    row: "border-l-red-500 critical-row-pulse",
    badge: "bg-red-500/15 text-red-400",
  },
  high: {
    dot: "bg-amber-500",
    row: "border-l-amber-500",
    badge: "bg-amber-500/15 text-amber-400",
  },
  medium: {
    dot: "bg-blue-500",
    row: "border-l-blue-400",
    badge: "bg-blue-500/15 text-blue-400",
  },
  low: {
    dot: "bg-slate-400",
    row: "border-l-slate-400",
    badge: "bg-slate-500/15 text-slate-400",
  },
};

export default function AnomaliesPanel({ anomalies }) {
  const { t, darkMode, lowBandwidth } = useApp();

  return (
    <div
      className={`rounded-2xl border p-5 hud-panel ${
        darkMode ? "border-slate-700/50 bg-slate-800/50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-4">
        <h2 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
          {t("anomaliesTitle")}
        </h2>
        <p className={`mt-0.5 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
          {t("anomaliesSubtitle")}
        </p>
      </div>

      {/* Table-style layout for desktop clarity */}
      <div className="space-y-2">
        {anomalies.map((a) => {
          const sev = severityConfig[a.severity];
          return (
            <div
              key={a.id}
              id={`anomaly-${a.id}`}
              className={`group rounded-xl border-l-[3px] ${sev.row} transition-all duration-200 ${
                darkMode
                  ? "border border-slate-700/50 bg-slate-800/30 hover:bg-slate-700/40"
                  : "border border-slate-200 bg-slate-50 hover:bg-white"
              }`}
            >
              <div className="flex items-start gap-4 p-4">
                {/* Severity dot */}
                <div className="mt-1.5">
                  <div className={`h-2.5 w-2.5 rounded-full ${sev.dot}`} />
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-mono ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{a.id}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${sev.badge}`}>
                      {t(a.severity)}
                    </span>
                    <span className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                      {a.detectedMinutesAgo} {t("agoMinutes")}
                    </span>
                  </div>

                  <p className={`mt-1 text-sm font-medium ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                    {a.description}
                  </p>

                  {!lowBandwidth && (
                    <div className={`mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                      <span>
                        <span className="font-medium">{t("source")}:</span> {a.source}
                      </span>
                      <span>
                        <span className="font-medium">{t("metric")}:</span> {a.metric}
                      </span>
                      <span>
                        <span className="font-medium">{t("expected")}:</span> {a.expected}
                      </span>
                      <span>
                        <span className="font-medium">{t("actual")}:</span>{" "}
                        <span className="text-red-400 font-semibold">{a.actual}</span>
                      </span>
                      <span>
                        <span className="font-medium">{t("deviation")}:</span>{" "}
                        <span className="text-red-400 font-semibold">{a.deviation}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-shrink-0 items-center gap-2">
                  <button
                    className={`focus-ring flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      darkMode
                        ? "bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25"
                        : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                    }`}
                  >
                    <Search size={14} />
                    {t("investigate")}
                  </button>
                  <button
                    className={`focus-ring flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      darkMode
                        ? "bg-slate-700/50 text-slate-400 hover:bg-slate-700 hover:text-slate-300"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700"
                    }`}
                  >
                    {t("dismiss")}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
