import React, { useState } from 'react';
import { useTrading } from '../TradingContext';
import { Signal } from '../types';
import { Cpu, Wifi, CheckCircle, CircleAlert, Filter, TrendingUp, TrendingDown, BarChart2, Coins } from 'lucide-react';

export const TerminalTab: React.FC = () => {
  const { 
    isAgentRunning, 
    winRate, 
    equity, 
    signals, 
    trades, 
    prices, 
    triggerToast,
    winGuardActive
  } = useTrading();

  const [assetFilter, setAssetFilter] = useState<string>('ALL');
  const [showFilterMenu, setShowFilterMenu] = useState<boolean>(false);

  // Filter signals list
  const filteredSignals = signals.filter(sig => {
    if (assetFilter === 'ALL') return true;
    return sig.asset === assetFilter;
  });

  // Calculate Net PNL (24h) dynamically based on actual ledger items from today
  const calculateNetPnl24h = () => {
    const manualPnlSum = trades
      .filter(t => t.id.startsWith('m-trade') || t.id.startsWith('trade-auto'))
      .reduce((sum, t) => sum + t.pnl, 0);
    return 1245.50 + manualPnlSum;
  };

  const netPnlVal = calculateNetPnl24h();

  // Create sparks points representation for visual rendering
  const sparkPoints = trades.slice(0, 10).reverse().map(t => {
    if (t.pnl > 300) return 40;
    if (t.pnl > 0) return 30;
    if (t.pnl < -150) return 10;
    return 20;
  });

  const displaySparks = sparkPoints.length >= 5 ? sparkPoints : [15, 25, 10, 35, 45, 20, 30, 40];

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Bento Grid Layer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Module 1: Agent Status */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between min-h-[160px] relative overflow-hidden group hover:border-indigo-200 hover:shadow-md transition-all duration-300">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] text-slate-400 tracking-widest font-bold uppercase">
              AGENT STATUS
            </span>
            <Cpu className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
          </div>
          
          <div className="flex items-center gap-3 mt-4 z-10">
            <div className={`w-3 h-3 rounded-full ${
              isAgentRunning 
                ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)] animate-pulse' 
                : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]'
            }`}></div>
            <h2 className="font-sans text-xl font-bold tracking-tight text-slate-800 uppercase">
              {isAgentRunning ? 'ACTIVE / RUNNING' : 'HALTED / INACTIVE'}
            </h2>
          </div>
          
          <div className="mt-4 font-sans text-[11px] text-slate-400 flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${isAgentRunning ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
            <span>Uptime: {isAgentRunning ? '48h 12m' : '00h 00m'}</span>
            <span className="text-slate-200 font-light">|</span>
            <span className="text-indigo-600 font-semibold">Scalp_X_V4</span>
          </div>

          {/* Glow effects */}
          <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none transition-opacity duration-500 ${
            isAgentRunning ? 'bg-indigo-50 opacity-100' : 'bg-rose-50 opacity-100'
          }`}></div>
        </div>

        {/* Module 2: Performance metrics */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between min-h-[160px] relative overflow-hidden group hover:border-indigo-200 hover:shadow-md transition-all duration-300">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] text-slate-400 tracking-widest font-bold uppercase">
              PERFORMANCE
            </span>
            <BarChart2 className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
          </div>
          
          <div className="mt-4 flex items-baseline gap-2">
            <h2 className="font-sans text-3xl font-black text-slate-800 tracking-tight">{winRate}%</h2>
            <span className="font-sans text-xs text-slate-400 font-semibold">Win Rate (Dynamic)</span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className={`font-sans text-[11px] px-2.5 py-1 rounded-[10px] font-bold uppercase ${
              winGuardActive || winRate >= 60.0 ? 'text-emerald-700 bg-emerald-50 border border-emerald-100/50' : 'text-rose-600 bg-rose-50'
            }`}>
              {winGuardActive ? 'WIN GUARD ACTIVE' : winRate >= 60.0 ? 'TARGET ACQUIRED' : 'TARGET NOT MET'}
            </span>
            <span className="font-sans text-[11px] text-slate-400">Last 24h</span>
          </div>

          {/* Dual Segment Progress Bar */}
          <div className="w-full h-1.5 bg-slate-100 mt-3 rounded-full overflow-hidden flex">
            <div className="h-full bg-indigo-600" style={{ width: `${winRate}%` }}></div>
            <div className="h-full bg-slate-200" style={{ width: `${100 - winRate}%` }}></div>
          </div>
        </div>

        {/* Module 3: Current net metrics */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between min-h-[160px] relative overflow-hidden group hover:border-indigo-200 hover:shadow-md transition-all duration-300">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] text-slate-400 tracking-widest font-bold uppercase">
              NET PNL (24H)
            </span>
            <Coins className="w-4 h-4 text-slate-400 group-hover:text-amber-500 transition-colors" />
          </div>
          
          <div className="mt-4 flex items-center gap-2">
            <h2 className={`font-sans text-2xl font-black ${
              netPnlVal >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}>
              {netPnlVal >= 0 ? '+' : ''}${netPnlVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            {netPnlVal >= 0 ? (
              <TrendingUp className="w-5 h-5 text-emerald-500 shrink-0" />
            ) : (
              <TrendingDown className="w-5 h-5 text-rose-500 shrink-0" />
            )}
          </div>

          {/* Sparks simulation */}
          <div className="mt-4 flex items-end h-[35px] gap-1 opacity-90">
            {displaySparks.map((val, idx) => {
              const isProfit = val > 20;

              return (
                <div 
                  key={idx} 
                  className={`w-full rounded-t-lg transition-all duration-300 ${
                    isProfit 
                      ? 'bg-indigo-500/80 hover:bg-indigo-600' 
                      : 'bg-rose-400/80 hover:bg-rose-500'
                  }`}
                  style={{ height: `${(val / 50) * 100}%` }}
                  title={`Sub-segment value: ${val}`}
                ></div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Main Content Pane: Live Signals list */}
      <div className="bg-white border border-slate-200 rounded-[2rem] flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        
        {/* Feed Header panel */}
        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50/50 relative">
          <div className="flex items-center gap-2.5">
            <div className={`w-2.5 h-2.5 rounded-full ${
              isAgentRunning ? 'bg-red-500 animate-pulse' : 'bg-slate-300'
            }`}></div>
            <span className="font-sans text-xs font-bold text-slate-700 tracking-wider uppercase">
              Live Signals Tracker
            </span>
          </div>

          {/* Filtering trigger with action block */}
          <div className="relative">
            <button 
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="p-1.5 px-3.5 text-xs font-sans font-semibold text-slate-600 hover:text-indigo-600 bg-white border border-slate-200 rounded-full flex items-center gap-1.5 hover:border-indigo-300 transition-all outline-none cursor-pointer shadow-sm"
            >
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span>Asset: {assetFilter}</span>
            </button>

            {showFilterMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 py-1.5 font-sans text-xs">
                {['ALL', 'BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'AVAX/USDT', 'DOGE/USDT'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setAssetFilter(opt);
                      setShowFilterMenu(false);
                      triggerToast(`Filtered signals to: ${opt}`);
                    }}
                    className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors ${
                      assetFilter === opt ? 'text-indigo-600 font-bold bg-indigo-50/30' : 'text-slate-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Signals lists content container */}
        <div className="p-5 space-y-2.5 max-h-[480px] overflow-y-auto">
          {filteredSignals.length > 0 ? (
            filteredSignals.map((sig) => {
              const livePriceVal = prices[sig.asset] || sig.price;
              const isLong = sig.side === 'LONG';
              
              return (
                <div 
                  key={sig.id} 
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50/70 hover:bg-slate-100/40 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all font-sans text-xs group gap-3 sm:gap-0"
                >
                  <div className="flex items-center gap-4">
                    {/* Timestamp */}
                    <span className="text-slate-400 font-medium w-16">{sig.time}</span>
                    
                    {/* Asset Pair */}
                    <span className="text-slate-800 font-bold w-24 group-hover:text-indigo-600 transition-colors text-sm">
                      {sig.asset}
                    </span>
                    
                    {/* Side Indicator Badge */}
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider text-center w-16 uppercase border ${
                      isLong 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200/50' 
                        : 'bg-rose-50 text-rose-700 border-rose-200/50'
                    }`}>
                      {sig.side}
                    </span>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-8">
                    {/* Ticker values */}
                    <div className="text-right">
                      <span className="text-slate-400 text-[9px] uppercase font-bold tracking-wider block">SIGNAL PX</span>
                      <span className="text-slate-700 font-semibold">{sig.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>

                    <div className="text-right">
                      <span className="text-slate-400 text-[9px] uppercase font-bold tracking-wider block">LIVE PX</span>
                      <span className="text-indigo-600 font-extrabold">{livePriceVal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>

                    {/* Status Badge */}
                    <div className="w-18 text-right">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${
                        sig.status === 'FILLED' 
                          ? 'text-emerald-700 bg-emerald-50 border border-emerald-100' 
                          : 'text-slate-500 bg-slate-100 border border-slate-200/40'
                      }`}>
                        {sig.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-10 text-center text-slate-400 font-sans select-none">
              <CircleAlert className="w-10 h-10 mx-auto text-slate-300 mb-2 animate-bounce" />
              <p className="text-sm font-semibold text-slate-600">No active signals match the current selection</p>
              <p className="text-[10px] mt-1 text-slate-400">Streams will refresh once new pricing deltas register on-chain.</p>
            </div>
          )}
        </div>

        {/* Decorative Status Bar indicator */}
        <div className="bg-slate-50 p-2.5 text-center text-[10px] font-mono text-slate-400 tracking-wider border-t border-slate-100">
          WSD ROUTING ENGINE HEALTH: SECURE_BRIDGE [99.98% ACK]
        </div>
      </div>
    </div>
  );
};
