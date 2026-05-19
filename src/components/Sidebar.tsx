import React from 'react';
import { useTrading } from '../TradingContext';
import { ActiveTab } from '../types';
import { 
   Terminal as TerminalIcon, 
   History as HistoryIcon, 
   Activity, 
   ShieldAlert, 
   Cpu, 
   Zap, 
   Radio 
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, isAgentRunning, connection, winRate, winGuardActive } = useTrading();

  const navItems = [
    {
      id: 'terminal' as ActiveTab,
      label: 'Terminal Feed',
      desc: 'Active Signals & metrics',
      icon: TerminalIcon,
    },
    {
      id: 'history' as ActiveTab,
      label: 'Performance History',
      desc: 'Equity curves & ledgers',
      icon: HistoryIcon,
    },
    {
      id: 'agents' as ActiveTab,
      label: 'API Bridges (Agents)',
      desc: 'Connectors & credentials',
      icon: Radio,
    },
    {
      id: 'execute' as ActiveTab,
      label: 'Manual Execution',
      desc: 'Real-time order setups',
      icon: Zap,
    },
    {
      id: 'risk' as ActiveTab,
      label: 'Risk Management',
      desc: 'Limit triggers & drawdowns',
      icon: ShieldAlert,
    },
  ];

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-14 bottom-0 w-72 bg-[#f8fafc]/90 border-r border-slate-200/80 py-6 flex-shrink-0 z-40">
      {/* Account Info Panel */}
      <div className="px-6 pb-6 border-b border-slate-200/60 mb-6 flex items-center gap-3">
        <div className="relative">
          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center border border-slate-200 shadow-sm overflow-hidden text-indigo-600">
            <Cpu className="w-5.5 h-5.5" />
          </div>
          {isAgentRunning && (
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white animate-pulse"></span>
          )}
        </div>
        <div>
          <div className="font-sans text-sm font-bold text-slate-800">
            SCALPER_01
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-sans text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
              PRO TIER
            </span>
            <span className="font-mono text-[10px] text-slate-400 font-medium">
              {connection.latency}ms
            </span>
          </div>
        </div>
      </div>

      {/* Nav Link Lists */}
      <div className="flex-1 flex flex-col gap-2 px-4">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-start gap-3 w-full px-4 py-3 rounded-2xl transition-all duration-200 outline-none text-left cursor-pointer border ${
                isActive
                  ? 'bg-white text-indigo-600 border-slate-200 shadow-sm font-semibold pl-5'
                  : 'text-slate-500 hover:bg-slate-100/70 hover:text-slate-800 border-transparent'
              }`}
            >
              <IconComponent className={`w-5 h-5 mt-0.5 shrink-0 transition-transform ${isActive ? 'scale-110 text-indigo-600' : 'text-slate-400'}`} />
              <div>
                <span className="block font-sans text-xs font-bold leading-none">
                  {item.label}
                </span>
                <span className="block text-[11px] text-slate-400 mt-1 leading-none">
                  {item.desc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Metrics Card - solid Indigo bento box */}
      <div className="mx-4 p-5 rounded-[1.75rem] bg-indigo-600 text-white relative overflow-hidden font-sans shadow-md mt-auto">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex justify-between items-center text-[10px] text-indigo-100 uppercase font-bold tracking-wider mb-2">
          <span>Engine Performance</span>
          <Activity className="w-3.5 h-3.5 text-amber-300" />
        </div>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xl font-black text-white">{winRate}%</span>
          <span className="text-[10px] text-amber-300 font-bold bg-white/15 px-1.5 py-0.2 rounded">
            {winGuardActive ? 'GUARD ACTIVE' : 'AUTO RATIO'}
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-amber-400" style={{ width: `${winRate}%` }}></div>
        </div>
        <div className="flex justify-between text-[9px] text-indigo-200 mt-1.5 uppercase font-bold">
          <span>{winGuardActive ? 'Guard Target' : 'Target Met'}</span>
          <span>60% Min Target</span>
        </div>
      </div>
    </aside>
  );
};
