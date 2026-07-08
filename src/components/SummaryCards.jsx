import { useApp } from "../context/AppContext";
import { ClipboardList, CheckCircle2, AlertTriangle } from "lucide-react";

export default function SummaryCards({ stats }) {
  const { t, darkMode, lowBandwidth } = useApp();

  const cards = [
    {
      id: "stat-pending",
      label: t("totalPending"),
      value: stats.totalPending,
      icon: ClipboardList,
      color: "text-amber-400",
      bg: darkMode ? "bg-amber-500/10" : "bg-amber-50",
      border: darkMode ? "border-amber-500/20" : "border-amber-200",
    },
    {
      id: "stat-resolved",
      label: t("resolvedToday"),
      value: stats.resolvedToday,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: darkMode ? "bg-emerald-500/10" : "bg-emerald-50",
      border: darkMode ? "border-emerald-500/20" : "border-emerald-200",
    },
    {
      id: "stat-escalated",
      label: t("escalated"),
      value: stats.escalated,
      icon: AlertTriangle,
      color: "text-red-400",
      bg: darkMode ? "bg-red-500/10" : "bg-red-50",
      border: darkMode ? "border-red-500/20" : "border-red-200",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.id}
          id={card.id}
          className={`rounded-xl border p-4 transition-all duration-300 ${card.bg} ${card.border} ${
            !lowBandwidth ? "hover:scale-[1.02]" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-xs font-medium uppercase tracking-wider ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                {card.label}
              </p>
              <p className={`mt-1 text-3xl font-bold tabular-nums ${darkMode ? "text-white" : "text-slate-900"}`}>
                {card.value}
              </p>
            </div>
            {!lowBandwidth && (
              <div className={`rounded-lg p-2.5 ${card.bg}`}>
                <card.icon size={22} className={card.color} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
