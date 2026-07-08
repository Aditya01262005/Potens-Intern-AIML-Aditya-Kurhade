import { useApp } from "../context/AppContext";

export default function KeyboardHelp() {
  const { t, darkMode } = useApp();

  const shortcuts = [
    { keys: ["J", "K"], desc: t("shortcutNav") },
    { keys: ["A"], desc: t("shortcutApprove") },
    { keys: ["H"], desc: t("shortcutHold") },
    { keys: ["D"], desc: t("shortcutDark") },
    { keys: ["L"], desc: t("shortcutLang") },
    { keys: ["B"], desc: t("shortcutBandwidth") },
  ];

  return (
    <div
      className={`rounded-2xl border p-5 ${
        darkMode ? "border-slate-700/50 bg-slate-800/50" : "border-slate-200 bg-white"
      }`}
    >
      <h3 className={`mb-3 text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
        {t("keyboardShortcuts")}
      </h3>
      <div className="space-y-2.5">
        {shortcuts.map((s, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{s.desc}</span>
            <div className="flex gap-1">
              {s.keys.map((k) => (
                <span key={k} className="kbd">{k}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
