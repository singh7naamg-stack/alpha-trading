import React from 'react';
import { useTrading } from '../TradingContext';
import { LayoutGrid, User, Cpu, Power, AlertTriangle, Play } from 'lucide-react';

export const Header: React.FC = () => {
  const { isAgentRunning, toggleAgent, triggerKillSwitch } = useTrading();

  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-14 transition-all duration-150 ease-in-out">
      {/* Top Left Menu Trigger */}
      <div className="flex items-center gap-3">
        <div className="text-indigo-600 p-1.5 rounded-xl border border-indigo-100 bg-indigo-50/50 flex items-center justify-center">
          <LayoutGrid className="w-4 h-4" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-indigo-600 rounded-md flex items-center justify-center">
            <div className="w-2.5 h-2.5 border border-white rounded-sm rotate-45"></div>
          </div>
          <span className="font-sans text-xs font-semibold text-slate-500 hidden sm:inline-block">
            ScalperOS v4.1
          </span>
        </div>
      </div>

      {/* App Title Display */}
      <div className="flex flex-col items-center">
        <h1 className="font-sans text-sm md:text-base font-bold tracking-tight text-slate-800 flex items-center gap-2 cursor-pointer">
          TERMINAL <span className="text-indigo-600 font-black italic">PRO</span>
          <span className="relative flex h-2 w-2">
            {isAgentRunning && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            )}
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isAgentRunning ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
          </span>
        </h1>
      </div>

      {/* Top Right Actions */}
      <div className="flex items-center gap-3">
        {/* Quick Kill Switch / Toggle */}
        <button
          onClick={triggerKillSwitch}
          className="text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/70 border border-rose-200 px-3 py-1.5 rounded-full font-sans text-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer font-bold shrink-0"
          title="Global Urgent Kill Switch"
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">KILL RUN</span>
        </button>

        {/* Quick Engine Switch */}
        <button
          onClick={() => toggleAgent()}
          className={`px-3 py-1.5 rounded-full font-sans text-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer font-bold ${
            isAgentRunning 
              ? 'text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-200' 
              : 'text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/70 border border-slate-200'
          }`}
          title={isAgentRunning ? "Pause Agent Execution" : "Initiate Trading Engine"}
        >
          {isAgentRunning ? <Power className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{isAgentRunning ? 'PAUSE' : 'START'}</span>
        </button>

        {/* User Account Capsule */}
        <div className="flex items-center gap-2 bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-sm text-slate-800 text-xs font-semibold">
          <div className="w-5 h-5 bg-amber-100 rounded-full flex items-center justify-center text-[9px] font-bold text-amber-800 leading-none">
            SC
          </div>
          <span className="hidden xs:inline text-slate-700">SCALPER_01</span>
        </div>
      </div>
    </header>
  );
};
