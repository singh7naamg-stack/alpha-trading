import React, { useState } from 'react';
import { useTrading } from '../TradingContext';
import { Download, AlertTriangle, RefreshCw, BarChart2, FileText } from 'lucide-react';
import { Trade } from '../types';

export const HistoryTab: React.FC = () => {
  const { 
    equity, 
    winRate, 
    tradesCount, 
    trades, 
    exportLedgerToCSV, 
    equityHistory, 
    isAgentRunning,
    triggerToast 
  } = useTrading();

  const [visibleCount, setVisibleCount] = useState<number>(5);

  const loadMoreTrades = () => {
    setVisibleCount(prev => prev + 3);
    triggerToast('Loaded older archive transactions from ledger database.');
  };

  const totalWins = trades.filter(t => t.pnl > 0).length;
  const totalLosses = trades.filter(t => t.pnl <= 0).length;

  // Generate SVG Points for Equity line
  const generateSvgPoints = () => {
    const width = 800;
    const height = 200;
    const padding = 10;
    
    if (equityHistory.length === 0) return '';
    
    const minVal = Math.min(...equityHistory) * 0.999;
    const maxVal = Math.max(...equityHistory) * 1.001;
    const valRange = maxVal - minVal;
    
    const points = equityHistory.map((val, idx) => {
      const x = padding + (idx / (equityHistory.length - 1)) * (width - padding * 2);
      const y = height - padding - ((val - minVal) / valRange) * (height - padding * 2);
      return `${x},${y}`;
    });
    
    return points.join(' ');
  };

  // Generate fill path for SVG gradient area
  const generateFillPath = () => {
    const points = generateSvgPoints();
    if (!points) return '';
    const pointsArr = points.split(' ');
    const firstPoint = pointsArr[0];
    const lastPoint = pointsArr[pointsArr.length - 1];
    
    const firstX = firstPoint.split(',')[0];
    const lastX = lastPoint.split(',')[0];
    
    return `M ${firstX},200 L ${points} L ${lastX},200 Z`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn font-sans text-xs">
      {/* Bento Stats section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Trader Profile */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between shadow-sm min-h-[140px] hover:shadow-md transition-shadow">
          <div>
            <h2 className="font-sans text-[10px] text-slate-400 tracking-widest font-bold uppercase">
              Trader ID
            </h2>
            <div className="font-sans text-lg font-extrabold text-slate-800 flex items-center gap-2 mt-1">
              SCALPER_01
              <span className={`inline-block w-2.5 h-2.5 rounded-full ${
                isAgentRunning ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.3)]' : 'bg-slate-300'
              }`}></span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 justify-between">
            <span className="font-sans text-[10px] text-amber-800 font-bold bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/50">
              Pro Tier
            </span>
            <div className="font-sans text-[10px] text-slate-400">
              Latency Bridge: 12ms
            </div>
          </div>
        </div>

        {/* Total Equity */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between shadow-sm min-h-[140px] hover:border-indigo-200 hover:shadow-md transition-all">
          <h2 className="font-sans text-[10px] text-slate-400 tracking-widest font-bold uppercase">
            Total Equity
          </h2>
          <div className="mt-2 text-left">
            <div className="font-sans text-2xl font-black text-emerald-600 tracking-tight">
              ${equity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="font-sans text-[10px] text-emerald-700 flex items-center mt-1 font-bold">
              <span className="bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-lg">+14.2% (All Time)</span>
            </div>
          </div>
        </div>

        {/* Win/Loss Balance */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between shadow-sm min-h-[140px] hover:shadow-md transition-shadow">
          <h2 className="font-sans text-[10px] text-slate-400 tracking-widest font-bold uppercase">
            Win/Loss Ratio
          </h2>
          <div className="mt-2 flex items-baseline gap-1.5">
            <div className="font-sans text-2xl font-black text-slate-800 tracking-tight">{winRate}%</div>
            <div className="font-sans text-[9.5px] text-slate-400 uppercase font-bold tracking-wider">Consistency</div>
          </div>
          {/* Progress bar visual dual side */}
          <div className="mt-2 flex gap-1 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="bg-indigo-600 h-full" style={{ width: `${winRate}%` }}></div>
            <div className="bg-rose-300 h-full" style={{ width: `${100 - winRate}%` }}></div>
          </div>
          <div className="flex justify-between font-sans text-[9px] mt-1 uppercase font-bold">
            <span className="text-indigo-600">{totalWins} Wins</span>
            <span className="text-rose-500">{totalLosses} Losses</span>
          </div>
        </div>

        {/* Total Trades volume */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between shadow-sm min-h-[140px] hover:shadow-md transition-shadow">
          <h2 className="font-sans text-[10px] text-slate-400 tracking-widest font-bold uppercase">
            Total Trades
          </h2>
          <div className="mt-2">
            <div className="font-sans text-2xl font-black text-slate-800 tracking-tight">{tradesCount}</div>
            <p className="font-sans text-[10px] text-slate-400 mt-1">
              Volume traded: <span className="font-semibold text-slate-600">{((tradesCount * 6000) / 1000000).toFixed(1)}M USD</span>
            </p>
          </div>
          {/* Mini aesthetic SVG path */}
          <div className="w-full h-6 mt-2 opacity-30 relative">
            <svg className="w-full h-full stroke-indigo-600 fill-none" preserveAspectRatio="none" strokeWidth="1.5" viewBox="0 0 100 20">
              <path d="M0,15 L10,12 L20,18 L30,5 L40,10 L50,2 L60,8 L70,4 L80,12 L90,2 L100,6"></path>
            </svg>
          </div>
        </div>

      </section>

      {/* Equity Line charts section - premium Slate-900 contrast bento block */}
      <section className="bg-slate-900 border border-slate-950 rounded-[2rem] p-6 flex flex-col h-[300px] text-white shadow-xl relative overflow-hidden group">
        {/* Soft background glow */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-600/15 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="flex items-center justify-between mb-4 z-10 relative">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/95">
              EQUITY CURVE HISTORICALS
            </span>
          </div>
          <div className="flex bg-white/10 rounded-full p-0.5 border border-white/5 font-sans text-[10px] select-none">
            <button className="px-3 py-1 text-white/60 hover:text-white cursor-pointer">1D</button>
            <button className="px-3 py-1 text-white/60 hover:text-white cursor-pointer">1W</button>
            <button className="px-3 py-1 text-white/60 hover:text-white cursor-pointer">1M</button>
            <button className="px-3 py-1 bg-indigo-600 text-white rounded-full shadow font-bold border-none cursor-pointer">ALL</button>
          </div>
        </div>

        {/* Dynamic Canvas charting vector */}
        <div className="flex-1 relative w-full mt-2 border-l border-b border-white/10">
          
          {/* Horizontal grid guide layout segments */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            <div className="w-full border-t border-white/5"></div>
            <div className="w-full border-t border-white/5"></div>
            <div className="w-full border-t border-white/5"></div>
            <div className="w-full border-t border-white/5"></div>
          </div>

          {/* SVG curves drawing */}
          <svg className="absolute inset-0 w-full h-full drop-shadow-[0_4px_12px_rgba(79,70,229,0.3)]" preserveAspectRatio="none" viewBox="0 0 800 200">
            <defs>
              <linearGradient id="equityGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.45"></stop>
                <stop offset="100%" stopColor="#4f46e5" stopOpacity="0"></stop>
              </linearGradient>
            </defs>
            {/* Area */}
            <path d={generateFillPath()} fill="url(#equityGradient)"></path>
            {/* Stroke Line */}
            <path d={generateSvgPoints()} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round"></path>
          </svg>

          {/* Glowing Tooltip Anchor represented on the latest point */}
          <div className="absolute bottom-[28px] right-[0px] w-2.5 h-2.5 bg-amber-400 rounded-full shadow-[0_0_12px_#fbbf24] ring-2 ring-slate-900"></div>
        </div>

        {/* X labels list coordinates */}
        <div className="flex justify-between mt-2 font-mono text-[10px] text-white/40 px-1 select-none z-10 relative">
          <span>Day 1</span>
          <span>Q1</span>
          <span>Q2</span>
          <span>Q3</span>
          <span className="text-indigo-300 font-bold">Present (Active)</span>
        </div>
      </section>

      {/* Transaction Detailed Ledger list */}
      <section className="bg-white border border-slate-200 rounded-[2rem] flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        
        {/* ledger header panel */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-400" />
            <h2 className="font-sans text-xs font-bold text-slate-800 tracking-wider uppercase">
              Execution Ledger
            </h2>
          </div>
          <button 
            onClick={exportLedgerToCSV}
            className="font-sans text-xs text-indigo-600 flex items-center gap-1.5 hover:text-indigo-700 bg-white hover:bg-slate-50 px-4 py-1.5 rounded-full border border-slate-200 shadow-sm transition-all cursor-pointer font-bold outline-none"
          >
            Export Ledger <Download className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Columns Legend */}
        <div className="grid grid-cols-5 gap-2 px-6 py-2.5 bg-slate-50 border-b border-slate-100 font-sans text-[10px] text-slate-400 uppercase tracking-wider font-bold select-none">
          <div className="col-span-1">Asset</div>
          <div className="col-span-1 text-center">Side</div>
          <div className="col-span-2 text-right">Entry / Exit</div>
          <div className="col-span-1 text-right">PnL (USD)</div>
        </div>

        {/* ledger items collection */}
        <div className="flex flex-col overflow-y-auto max-h-[350px]">
          {trades.slice(0, visibleCount).map((trade, idx) => {
            const isWin = trade.pnl >= 0;

            return (
              <div 
                key={trade.id || idx} 
                className="grid grid-cols-5 gap-2 px-6 py-4 border-b border-slate-100 hover:bg-slate-50/55 transition-colors items-center relative overflow-hidden font-sans text-xs"
              >
                {/* Horizontal depth indicator bar */}
                <div 
                  className={`absolute left-0 top-0 bottom-0 -z-10 opacity-[0.03] ${
                    isWin ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${Math.min(100, (Math.abs(trade.pnl) / 500) * 100)}%` }}
                ></div>

                {/* Asset name */}
                <div className="col-span-1 font-bold text-slate-800 truncate">
                  {trade.asset}
                </div>

                {/* Trade Side badge */}
                <div className="col-span-1 flex justify-center">
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border tracking-wider uppercase ${
                    trade.side === 'LONG' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200/50' 
                      : 'bg-rose-50 text-rose-700 border-rose-200/50'
                  }`}>
                    {trade.side}
                  </span>
                </div>

                {/* Entry vs Exit price details */}
                <div className="col-span-2 text-right flex flex-col">
                  <span className="text-[10.5px] text-slate-400">In: {trade.entryPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  <span className="text-xs text-slate-700 font-bold">Out: {trade.exitPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>

                {/* PnL dollar figures */}
                <div className={`col-span-1 text-right font-extrabold text-xs ${
                  isWin ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {isWin ? '+' : ''}${trade.pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Trigger panel */}
        {visibleCount < trades.length && (
          <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-center">
            <button 
              onClick={loadMoreTrades}
              className="text-slate-500 hover:text-indigo-600 font-sans font-bold text-xs flex items-center justify-center gap-1.5 transition-colors outline-none cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Load More Archive Lines
            </button>
          </div>
        )}

      </section>
    </div>
  );
};
