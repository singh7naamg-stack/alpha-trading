import React, { useState, useEffect } from 'react';
import { useTrading } from '../TradingContext';
import { Play, ToggleLeft, ToggleRight, Trash2, Cpu, AlertCircle, Plus, Minus, Send, TrendingUp, TrendingDown, Clock, Activity } from 'lucide-react';

export const ExecuteTab: React.FC = () => {
  const {
    isAgentRunning,
    toggleAgent,
    winRate,
    prices,
    activeAsset,
    setActiveAsset,
    manualTradeSize,
    setManualTradeSize,
    executeManualTrade,
    logs,
    chartInterval,
    setChartInterval,
    triggerToast,
    winGuardActive,
    winGuardWins,
    winGuardTrades
  } = useTrading();

  const handleSizeChange = (val: number) => {
    let current = parseFloat(manualTradeSize);
    if (isNaN(current)) current = 1.0;
    const nextVal = Math.max(0.005, parseFloat((current + val).toFixed(3)));
    setManualTradeSize(nextVal.toString());
  };

  const currentPrice = prices[activeAsset] || 64000.00;

  const [bids, setBids] = useState<Array<{ price: number, size: number, percent: number }>>([]);
  const [asks, setAsks] = useState<Array<{ price: number, size: number, percent: number }>>([]);

  useEffect(() => {
    const generateOrderBook = () => {
      const askList = [];
      const bidList = [];
      const step = activeAsset.includes('BTC') ? 1.5 : activeAsset.includes('ETH') ? 0.25 : 0.05;

      for (let i = 1; i <= 4; i++) {
        const askPrice = currentPrice + i * step;
        const bidPrice = currentPrice - i * step;
        askList.push({
          price: parseFloat(askPrice.toFixed(2)),
          size: parseFloat((Math.random() * 2.5 + 0.1).toFixed(3)),
          percent: Math.floor(Math.random() * 85) + 15
        });
        bidList.push({
          price: parseFloat(bidPrice.toFixed(2)),
          size: parseFloat((Math.random() * 3 + 0.1).toFixed(3)),
          percent: Math.floor(Math.random() * 85) + 15
        });
      }
      setAsks(askList.reverse());
      setBids(bidList);
    };

    generateOrderBook();
    const interval = setInterval(generateOrderBook, 3000);
    return () => clearInterval(interval);
  }, [currentPrice, activeAsset]);

  const handleOrderBookClick = (price: number, size: number) => {
    setManualTradeSize(size.toString());
    triggerToast(`Size copied from order book line: ${size}`);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full animate-fadeIn select-none font-sans text-xs text-slate-700">
      
      {/* Left Column: Overrides and Parameters Controls */}
      <aside className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
        
        {/* Module 1: Agent status block */}
        <div className="bg-white border border-slate-200 rounded-[2rem] flex flex-col p-6 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">Agent Engine Status</h2>
            <span className="flex h-2 w-2 relative">
              {isAgentRunning ? (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </>
              ) : (
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              )}
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-baseline">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Model</p>
                <p className="text-base font-extrabold text-slate-800">SCALP_X_V4</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Session Time</p>
                <p className="text-base font-black text-indigo-600">
                  {isAgentRunning ? '04:12:33' : '00:00:00'}
                </p>
              </div>
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="font-bold text-slate-700">System Execution</span>
              <button 
                onClick={() => toggleAgent()}
                className="outline-none focus:outline-none focus:ring-0 cursor-pointer text-indigo-600"
              >
                {isAgentRunning ? (
                  <ToggleRight className="w-9 h-9 text-indigo-600 transition-all" />
                ) : (
                  <ToggleLeft className="w-9 h-9 text-slate-300 transition-all" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Win Rate</p>
                <p className="text-base font-black text-indigo-600 mt-0.5">{winRate}%</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">PnL Session</p>
                <p className="text-base font-black text-emerald-600 mt-0.5">+$4,210.50</p>
              </div>
            </div>
          </div>
        </div>

        {/* Module 2: Manual override dispatch controls */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-400 uppercase tracking-widest text-[9px] flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-500 animate-bounce" /> Manual Override
            </h2>
          </div>

          <div className="space-y-4 flex flex-col flex-1">
            {/* Asset Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Trading Asset Pair</label>
              <div className="relative">
                <select 
                  value={activeAsset}
                  onChange={(e) => setActiveAsset(e.target.value)}
                  className="w-full bg-slate-50 text-slate-800 font-bold border border-slate-100 p-3 px-4 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-150 outline-none appearance-none cursor-pointer"
                >
                  <option value="BTC/USDT">BTC/USDT (≈ {prices['BTC/USDT']?.toLocaleString()})</option>
                  <option value="ETH/USDT">ETH/USDT (≈ {prices['ETH/USDT']?.toLocaleString()})</option>
                  <option value="SOL/USDT">SOL/USDT (≈ {prices['SOL/USDT']?.toLocaleString()})</option>
                  <option value="AVAX/USDT">AVAX/USDT (≈ {prices['AVAX/USDT']?.toLocaleString()})</option>
                  <option value="DOGE/USDT">DOGE/USDT (≈ {prices['DOGE/USDT']?.toLocaleString()})</option>
                </select>
                <div className="absolute right-4 top-4.5 pointer-events-none text-slate-400 text-[10px]">
                  ▼
                </div>
              </div>
            </div>

            {/* Size block */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Order Size</label>
              <div className="flex items-center bg-slate-50 border border-slate-100 rounded-xl overflow-hidden">
                <button 
                  onClick={() => handleSizeChange(-0.1)}
                  className="bg-slate-100/80 p-3 hover:bg-slate-200 text-slate-600 transition-all outline-none border-none cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input 
                  type="text" 
                  value={manualTradeSize}
                  onChange={(e) => setManualTradeSize(e.target.value)}
                  className="bg-transparent text-center font-bold text-slate-800 flex-1 border-none focus:ring-0 py-2 w-full outline-none"
                />
                <button 
                  onClick={() => handleSizeChange(0.1)}
                  className="bg-slate-100/80 p-3 hover:bg-slate-200 text-slate-600 transition-all outline-none border-none cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Price reference feedback of active selection */}
            <div className="text-center bg-indigo-50/50 border border-indigo-100/40 p-3 rounded-2xl select-none">
              <span className="text-slate-400 uppercase block text-[8px] font-bold tracking-wider">Simulated Notional Allocation</span>
              <span className="text-indigo-600 font-extrabold text-sm block mt-0.5">
                ${(parseFloat(manualTradeSize) * currentPrice || 0).toLocaleString(undefined, { maximumFractionDigits: 2 })} USDT
              </span>
            </div>

            {/* Win-Rate Guard Status Badge */}
            <div className="flex items-center justify-between p-3 bg-indigo-50/40 border border-indigo-100/30 rounded-2xl">
              <span className="text-slate-400 text-[9px] uppercase font-bold tracking-widest leading-none">ALG-WIN ROUTER</span>
              <span className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${winGuardActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></span>
                <span className={`font-sans text-[10px] font-extrabold uppercase tracking-wide leading-none ${winGuardActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                  {winGuardActive ? `${winGuardWins}/${winGuardTrades} ENFORCED` : 'OFFLINE (BYPASS)'}
                </span>
              </span>
            </div>

            {/* BUY / SELL Action Keys */}
            <div className="flex gap-3 pt-3">
              <button
                onClick={() => executeManualTrade('LONG')}
                className="flex-1 bg-indigo-600 text-white hover:bg-indigo-700 font-bold py-3.5 text-center text-xs rounded-2xl transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                BUY / LONG
              </button>
              <button
                onClick={() => executeManualTrade('SHORT')}
                className="flex-1 bg-rose-600 text-white hover:bg-rose-700 font-bold py-3.5 text-center text-xs rounded-2xl transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                SELL / SHORT
              </button>
            </div>
          </div>
        </div>

      </aside>

      {/* Middle Column: Trade Setup charts and execution streams log console */}
      <section className="flex-grow flex flex-col gap-6 min-w-[300px]">
        
        {/* Setup visualization */}
        <div className="bg-white border border-slate-200 rounded-[2rem] flex flex-col h-[300px] shadow-sm hover:shadow-md transition-shadow overflow-hidden relative">
          <div className="flex items-center justify-between px-6 py-4 bg-slate-50/50 border-b border-slate-200">
            <h2 className="font-bold text-slate-800 uppercase tracking-widest text-[9px] flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-indigo-600 animate-pulse" /> Trade Setup Graphic
            </h2>
            <div className="flex gap-1 bg-white/50 p-0.5 rounded-full border border-slate-200">
              <button 
                onClick={() => setChartInterval('1M')}
                className={`px-3 py-1 rounded-full text-[10px] font-sans hover:text-indigo-600 transition-colors font-bold cursor-pointer ${
                  chartInterval === '1M' ? 'bg-indigo-600 text-white hover:text-white' : 'text-slate-400'
                }`}
              >
                1M
              </button>
              <button 
                onClick={() => setChartInterval('5M')}
                className={`px-3 py-1 rounded-full text-[10px] font-sans hover:text-indigo-600 transition-colors font-bold cursor-pointer ${
                  chartInterval === '5M' ? 'bg-indigo-600 text-white hover:text-white' : 'text-slate-400'
                }`}
              >
                5M
              </button>
            </div>
          </div>

          <div className="flex-1 relative bg-slate-50/30 w-full h-full overflow-hidden flex flex-col justify-end p-6">
            
            {/* Top Stats layer on graph */}
            <p className="text-[10px] text-slate-400 absolute top-4 left-6 font-bold select-none leading-none">
              RSI: {chartInterval === '1M' ? '32.4' : '48.9'} | MACD: {chartInterval === '1M' ? 'Cross Down' : 'Divergence Bullish'}
            </p>

            <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
              backgroundImage: 'linear-gradient(to right, #3a3b3c 1px, transparent 1px), linear-gradient(to bottom, #3a3b3c 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}></div>

            {/* Simulated interactive Candlesticks block representation */}
            <div className="w-full flex justify-around items-end h-[160px] pb-4 relative z-10 select-none">
              
              {/* candle 1 */}
              <div className="flex flex-col items-center relative group">
                <div className="w-[1.5px] h-32 bg-slate-300 absolute bottom-4"></div>
                <div className="w-4 h-16 bg-slate-300 rounded-sm z-10 hover:bg-slate-400 transition-colors"></div>
                <span className="absolute bottom-[-16px] text-[8px] text-slate-400 font-bold">T-3</span>
              </div>

              {/* candle 2 */}
              <div className="flex flex-col items-center relative group">
                <div className="w-[1.5px] h-24 bg-indigo-500 absolute bottom-6"></div>
                <div className="w-4 h-12 bg-indigo-500/90 rounded-sm z-10 hover:bg-indigo-600 transition-colors"></div>
                <span className="absolute bottom-[-16px] text-[8px] text-slate-400 font-bold">T-2</span>
              </div>

              {/* candle 3 */}
              <div className="flex flex-col items-center relative group">
                <div className="w-[1.5px] h-40 bg-slate-300 absolute bottom-1"></div>
                <div className="w-4 h-24 bg-slate-300 rounded-sm z-10 hover:bg-slate-400 transition-colors"></div>
                <span className="absolute bottom-[-16px] text-[8px] text-slate-400 font-bold">T-1</span>
              </div>

              {/* candle 4 (Active candle pulsing) */}
              <div className="flex flex-col items-center relative group animate-pulse">
                <div className="w-[1.5px] h-28 bg-indigo-500 absolute bottom-4"></div>
                <div className="w-4 h-16 bg-indigo-500 rounded-sm z-10 shadow-[0_0_12px_rgba(99,102,241,0.3)]"></div>
                <span className="absolute bottom-[-16px] text-[8px] text-indigo-600 font-extrabold animate-bounce">LIVE</span>
              </div>

              {/* simulated baseline path */}
              <svg className="absolute inset-0 h-full w-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,80 Q25,60 50,70 T100,40" fill="none" stroke="#6366f1" strokeDasharray="4,4" strokeWidth="1" className="opacity-30"></path>
              </svg>

            </div>
          </div>
        </div>

        {/* Execution feed console logs */}
        <div className="bg-white border border-slate-200 rounded-[2rem] flex flex-col flex-1 min-h-[170px] shadow-sm hover:shadow-md transition-shadow overflow-hidden">
          <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-200 flex justify-between items-center">
            <h2 className="font-bold text-slate-800 uppercase tracking-widest text-[9px] flex items-center gap-1.5">
              <span>Terminal Execution Feed</span>
            </h2>
            <span className="text-[9px] text-slate-400 flex items-center gap-1 font-sans font-bold">
              <Clock className="w-3.5 h-3.5" /> SECURE CONSOLE
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-1.5 font-mono text-[10.5px] bg-slate-50/20 select-text">
            {logs.map((log) => {
              const labelColor = 
                log.type === 'AGENT' ? 'text-indigo-600 font-bold' :
                log.type === 'EXEC' ? 'text-sky-600 font-bold' :
                log.type === 'FILL' ? 'text-amber-600 font-bold' : 'text-slate-400';

              return (
                <div key={log.id} className="flex gap-4 items-start select-text hover:bg-slate-100/40 py-0.5 rounded transition-colors">
                  <span className="text-slate-400 select-none shrink-0 w-16">{log.time}</span>
                  <span className={`shrink-0 w-16 select-none ${labelColor}`}>[{log.type}]</span>
                  <span className="text-slate-600 select-text leading-tight">{log.message}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Right Column: Order Book Live Feeds */}
      <aside className="w-full lg:w-64 bg-white border border-slate-200 rounded-[2rem] flex flex-col shrink-0 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        
        <div className="p-4.5 border-b border-slate-200 bg-slate-50/55 flex justify-between items-center">
          <h2 className="font-bold text-slate-800 uppercase tracking-widest text-[9px]">Exchange Order Book</h2>
          <span className="text-[9.5px] text-slate-400 uppercase font-bold tracking-wider">{activeAsset.split('/')[0]}</span>
        </div>

        <div className="flex-1 flex flex-col py-1">
          {/* Legend headers */}
          <div className="flex justify-between px-4 py-1.5 text-slate-400 text-[9px] uppercase font-bold tracking-wider select-none border-b border-slate-100">
            <span>Price</span>
            <span>Size</span>
          </div>

          {/* ASKS sellers descending list */}
          <div className="flex flex-col-reverse justify-end flex-1 overflow-hidden font-mono text-[11px]">
            {asks.map((ask, idx) => (
              <div 
                key={`ask-${idx}`} 
                onClick={() => handleOrderBookClick(ask.price, ask.size)}
                className="relative flex justify-between px-4 py-1.5 hover:bg-slate-50 cursor-pointer transition-all items-center"
              >
                <div className="absolute top-0 bottom-0 right-0 bg-rose-100/30 z-0 transition-all rounded-r" style={{ width: `${ask.percent}%` }}></div>
                <span className="text-rose-600 font-bold z-10">{ask.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                <span className="text-slate-700 font-semibold z-10">{ask.size.toFixed(3)}</span>
              </div>
            ))}
          </div>

          {/* Current Middle Spread Anchor */}
          <div className="flex items-center justify-center py-3 my-1 bg-indigo-50/60 border-y border-indigo-100 text-indigo-700 font-bold text-xs select-none gap-1 leading-none">
            <span>{currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <TrendingUp className="w-4 h-4 text-indigo-600 shrink-0" />
            <span className="text-[9px] text-indigo-500 font-extrabold tracking-widest leading-none">SPREAD</span>
          </div>

          {/* BIDS buyers ascending list */}
          <div className="flex flex-col flex-1 overflow-hidden font-mono text-[11px]">
            {bids.map((bid, idx) => (
              <div 
                key={`bid-${idx}`} 
                onClick={() => handleOrderBookClick(bid.price, bid.size)}
                className="relative flex justify-between px-4 py-1.5 hover:bg-slate-50 cursor-pointer transition-all items-center"
              >
                <div className="absolute top-0 bottom-0 right-0 bg-emerald-100/30 z-0 transition-all rounded-r" style={{ width: `${bid.percent}%` }}></div>
                <span className="text-emerald-600 font-bold z-10">{bid.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                <span className="text-slate-700 font-semibold z-10">{bid.size.toFixed(3)}</span>
              </div>
            ))}
          </div>
        </div>

      </aside>

    </div>
  );
};
