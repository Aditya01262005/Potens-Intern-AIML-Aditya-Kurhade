import { useState, useEffect } from "react";
import { Plane, Lock, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function LoginScreen() {
  const { login } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [takingOff, setTakingOff] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin@123") {
      setError(false);
      setTakingOff(true);
      // Wait for takeoff animation to finish before actually logging in
      setTimeout(() => {
        login();
      }, 2500);
    } else {
      setError(true);
      setPassword("");
    }
  };

  if (takingOff) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden runway-bg takeoff-shake">
        <div className="plane-animate text-emerald-400">
          <Plane size={120} strokeWidth={1.5} className="drop-shadow-[0_0_25px_rgba(52,211,153,0.8)]" />
        </div>
        <div className="absolute bottom-10 left-0 right-0 text-center text-emerald-400 font-mono text-xl animate-pulse font-bold tracking-widest">
          AUTHORIZATION GRANTED. SYSTEM INITIATING.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-900 bg-cockpit-grid p-4">
      <div className="absolute inset-0 scanlines-overlay opacity-30 pointer-events-none" />
      
      <div className="w-full max-w-md p-8 rounded-2xl hud-panel bg-slate-900/80 border border-slate-700/50 backdrop-blur-xl relative z-10 animate-fade-in shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 border border-slate-700 mb-4 shadow-inner">
            <ShieldCheck size={32} className="text-indigo-400 drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Cockpit OS</h1>
          <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest">Secure Access Protocol</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Operator ID</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
              placeholder="admin"
              autoComplete="off"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Passcode</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
              placeholder="•••••••••"
            />
          </div>

          {error && (
            <p className="text-red-400 text-xs font-bold text-center bg-red-500/10 py-2 rounded border border-red-500/20 animate-pulse">
              ACCESS DENIED. INVALID CREDENTIALS.
            </p>
          )}

          <button
            type="submit"
            className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-widest uppercase rounded-lg px-4 py-3.5 transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]"
          >
            <Lock size={16} />
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
}
