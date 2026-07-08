import { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { Activity, Clock, Shield, TrendingUp, TrendingDown, Server, Zap } from "lucide-react";

export default function LiveCounter({ initialMetrics }) {
  const { t, darkMode, lowBandwidth } = useApp();
  const [metrics, setMetrics] = useState(initialMetrics);
  
  // Keep history for the sparkline chart
  const [history, setHistory] = useState(Array(20).fill(initialMetrics.ordersPerMinute));
  
  const intervalRef = useRef(null);

  // Simulate live ticking counter — updates every second
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setMetrics((prev) => {
        const delta = Math.floor(Math.random() * 3) + 1;
        const newOrders = prev.ordersProcessing + delta;

        const opmDrift = (Math.random() - 0.5) * 4;
        const newOpm = Math.max(10, Math.min(45, prev.ordersPerMinute + opmDrift));

        const ptDrift = (Math.random() - 0.5) * 0.4;
        const newPt = Math.max(1.5, Math.min(9, prev.avgProcessingTimeSec + ptDrift));

        // Update sparkline history
        setHistory((prevHist) => {
          const newHist = [...prevHist, newOpm];
          if (newHist.length > 20) newHist.shift();
          return newHist;
        });

        return {
          ...prev,
          ordersProcessing: newOrders,
          ordersPerMinute: Math.round(newOpm * 10) / 10,
          avgProcessingTimeSec: Math.round(newPt * 10) / 10,
        };
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  // Calculate SVG points for the sparkline
  const maxOpm = Math.max(...history, 30);
  const minOpm = Math.min(...history, 0);
  const range = maxOpm - minOpm || 1;
  const points = history.map((val, i) => {
    const x = (i / (history.length - 1)) * 100;
    const y = 100 - ((val - minOpm) / range) * 80 - 10; // keep within 10-90% bounds
    return `${x},${y}`;
  }).join(" ");

  return (
    <div
      className={`rounded-2xl border p-5 hud-panel relative overflow-hidden flex flex-col h-full ${
        darkMode ? "border-slate-700/50 bg-slate-800/50" : "border-slate-200 bg-white"
      }`}
    >
      {/* Radar Background Layer */}
      <div className="absolute inset-0 radar-bg opacity-30 pointer-events-none" />
      
      {/* Header with live indicator */}
      <div className="relative z-10 mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse-dot" />
            <div className="absolute inset-0 h-3 w-3 rounded-full bg-emerald-500 opacity-40 animate-ping" />
          </div>
          <h2 className={`text-lg font-bold tracking-wide ${darkMode ? "text-white" : "text-slate-900"}`}>
            SYSTEM THROUGHPUT
          </h2>
        </div>
        <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${darkMode ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'bg-indigo-100 text-indigo-700'}`}>
          Live Stream
        </div>
      </div>

      {/* Big number & Sparkline */}
      <div className="relative z-10 mb-6 flex items-end justify-between">
        <div>
          <p className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
            Total Orders Processed
          </p>
          <div className="flex items-baseline gap-3 animate-float">
            <p
              key={metrics.ordersProcessing} // Forces re-render animation
              className={`text-6xl font-black tabular-nums tracking-tighter animate-number-update ${
                darkMode ? "text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]" : "text-slate-900"
              }`}
              id="live-orders-count"
            >
              {metrics.ordersProcessing.toLocaleString()}
            </p>
            <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <TrendingUp size={14} />
              <span>+12%</span>
            </div>
          </div>
        </div>

        {/* Live Sparkline Chart */}
        {!lowBandwidth && (
          <div className="w-24 h-12 ml-4">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
              <polyline
                fill="none"
                stroke={darkMode ? "#34d399" : "#10b981"}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
                className="drop-shadow-[0_4px_6px_rgba(52,211,153,0.3)] transition-all duration-300"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Sub-metrics grid */}
      <div className="relative z-10 grid grid-cols-2 gap-3 mt-auto">
        <MetricTile
          icon={Zap}
          label="RATE / MINUTE"
          value={metrics.ordersPerMinute}
          delta="+2.4"
          darkMode={darkMode}
          lowBandwidth={lowBandwidth}
        />
        <MetricTile
          icon={Clock}
          label="LATENCY AVG"
          value={`${metrics.avgProcessingTimeSec}s`}
          delta="-0.2s"
          darkMode={darkMode}
          lowBandwidth={lowBandwidth}
        />
        <MetricTile
          icon={Server}
          label="SYSTEM UPTIME"
          value={`${metrics.uptimePercent}%`}
          darkMode={darkMode}
          lowBandwidth={lowBandwidth}
          accent="emerald"
        />
        <MetricTile
          icon={Shield}
          label="SLA COMPLIANCE"
          value={`${metrics.slaCompliancePercent}%`}
          darkMode={darkMode}
          lowBandwidth={lowBandwidth}
          accent={metrics.slaCompliancePercent >= 95 ? "emerald" : "amber"}
        />
      </div>
    </div>
  );
}

function MetricTile({ icon: Icon, label, value, delta, darkMode, lowBandwidth, accent }) {
  const accentColor = accent === "emerald" ? "text-emerald-400" : accent === "amber" ? "text-amber-400" : "";
  const isPositiveDelta = delta && delta.startsWith("+");
  const isNegativeDelta = delta && delta.startsWith("-");

  return (
    <div
      className={`rounded-xl border p-3.5 transition-all duration-200 flex flex-col justify-between ${
        darkMode
          ? "border-slate-700/40 bg-slate-800/40 hover:bg-slate-700/40"
          : "border-slate-200 bg-slate-50 hover:bg-slate-100"
      }`}
    >
      <div className="flex items-center gap-2 mb-2">
        {!lowBandwidth && <Icon size={14} className={darkMode ? "text-slate-500" : "text-slate-400"} />}
        <span className={`text-[10px] font-bold tracking-widest ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{label}</span>
      </div>
      
      <div className="flex items-end justify-between">
        <p className={`text-xl font-black tabular-nums tracking-tight ${accentColor || (darkMode ? "text-white" : "text-slate-900")}`}>
          {value}
        </p>
        
        {delta && !lowBandwidth && (
          <div className={`flex items-center text-[10px] font-bold ${isPositiveDelta ? 'text-emerald-400' : isNegativeDelta ? 'text-emerald-400' : 'text-slate-400'}`}>
            {isPositiveDelta ? <TrendingUp size={12} className="mr-0.5" /> : isNegativeDelta ? <TrendingDown size={12} className="mr-0.5" /> : null}
            {delta}
          </div>
        )}
      </div>
    </div>
  );
}
