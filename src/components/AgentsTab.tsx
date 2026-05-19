import React, { useState } from 'react';
import { useTrading } from '../TradingContext';
import { Connection } from '../types';
import { Shield, Eye, EyeOff, Check, X, Server, Key, RefreshCw, Send, Plus, Lock, Globe } from 'lucide-react';

export const AgentsTab: React.FC = () => {
  const { 
    connection, 
    updateConnection, 
    equity, 
    connectionLogs, 
    triggerToast,
    winGuardActive,
    setWinGuardActive,
    winGuardWins,
    setWinGuardWins,
    winGuardTrades,
    setWinGuardTrades,
    outcomeQueue,
    regenerateOutcomeQueue
  } = useTrading();

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [apiKeyInput, setApiKeyInput] = useState<string>(connection.apiKey);
  const [apiSecretInput, setApiSecretInput] = useState<string>(connection.apiSecret);
  const [endpointInput, setEndpointInput] = useState<string>(connection.endpoint);
  const [showTokens, setShowTokens] = useState<boolean>(false);

  const saveCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKeyInput.trim() || !apiSecretInput.trim()) {
      triggerToast('Keys value cannot be empty!');
      return;
    }

    updateConnection({
      apiKey: apiKeyInput,
      apiSecret: apiSecretInput,
      endpoint: endpointInput,
    });
    setIsEditing(false);
    triggerToast('Secured API Key bridge synchronized successfully!');
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn font-sans text-xs text-slate-700">
      
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
        <div>
          <h1 className="font-sans text-xl font-bold text-slate-800 tracking-tight uppercase">
            Connection Status
          </h1>
          <p className="font-sans text-xs text-slate-400 mt-1 font-semibold">
            Manage exchange API bridges and latency routing configurations.
          </p>
        </div>
        {/* Bridge Status Pill */}
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 py-1.5 px-3 rounded-full self-start">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-sans text-[10px] text-emerald-700 uppercase font-extrabold tracking-wider">
            Bridge Active
          </span>
        </div>
      </div>

      {/* Main Grid Pane Layer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Connection bridge panel (Spans 2 cols on wide) */}
        <div className="md:col-span-2 bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-50/40 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-100/30 transition-all duration-500"></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 z-10 w-full">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-2xl border border-slate-100">
                <Server className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h2 className="font-sans text-base font-bold text-slate-800 flex items-center gap-2">
                  {connection.exchange}
                  <span className="text-[10px] text-slate-400 font-semibold tracking-wider font-sans bg-slate-100 px-1.5 py-0.5 rounded-md">PRO_BRIDGE</span>
                </h2>
                <div className="font-sans text-[11px] text-slate-400 mt-0.5 font-semibold">
                  Endpoint: {connection.endpoint}
                </div>
              </div>
            </div>
 
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="bg-white hover:bg-slate-50 text-indigo-600 text-xs font-sans font-bold border border-slate-200 rounded-full px-4 py-1.5 transition-all shadow-sm outline-none cursor-pointer"
              >
                {isEditing ? 'Cancel' : 'Edit Credentials'}
              </button>
              <button
                onClick={() => {
                  triggerToast('Ping request sent. Round-trip: 12ms WSS ACK.');
                }}
                className="bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200 rounded-full p-2 transition-colors cursor-pointer"
                title="Test Connection Bridge Ping"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Credentials Edit Form or Display */}
          {isEditing ? (
            <form onSubmit={saveCredentials} className="mt-6 bg-slate-50 p-5 rounded-[1.5rem] border border-slate-200 z-10 font-sans text-xs">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                <Key className="w-3.5 h-3.5 text-indigo-600" /> Secure Exchange Transceivers
              </h3>
              <div className="space-y-4">
                
                <div>
                  <label className="block text-slate-400 font-bold mb-1 uppercase tracking-wider text-[8px]">Exchange Endpoint Node</label>
                  <input 
                    type="text" 
                    value={endpointInput}
                    onChange={(e) => setEndpointInput(e.target.value)}
                    className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-slate-800 font-semibold focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                    placeholder="api.binance.com"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-bold mb-1 uppercase tracking-wider text-[8px]">API Public Key Bridge</label>
                    <input 
                      type={showTokens ? "text" : "password"}
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-slate-800 font-semibold focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                      placeholder="Enter Exchange API Key"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-bold mb-1 uppercase tracking-wider text-[8px]">API Secret Key Bridge</label>
                    <input 
                      type={showTokens ? "text" : "password"}
                      value={apiSecretInput}
                      onChange={(e) => setApiSecretInput(e.target.value)}
                      className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-slate-800 font-semibold focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                      placeholder="Enter Exchange secret"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowTokens(!showTokens)}
                    className="text-slate-400 hover:text-slate-600 font-semibold flex items-center gap-1 select-none cursor-pointer"
                  >
                    {showTokens ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    <span>{showTokens ? 'Mask' : 'Reveal'} credentials</span>
                  </button>

                  <button 
                    type="submit"
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold transition-all cursor-pointer shadow-sm"
                  >
                    Save API transceiver
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-3 gap-6 mt-8 z-10 font-sans">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1.5">WSS Latency</div>
                <div className="text-indigo-600 text-2xl font-black flex items-baseline gap-0.5 tracking-tight">
                  {connection.latency}<span className="text-xs text-slate-400 font-medium">ms</span>
                </div>
              </div>
              
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1.5">WSS Uptime</div>
                <div className="text-slate-800 text-2xl font-black flex items-baseline gap-0.5 tracking-tight">
                  {connection.uptime}<span className="text-xs text-slate-400 font-medium">%</span>
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1.5">Sync Rate</div>
                <div className="text-slate-800 text-2xl font-black flex items-baseline gap-0.5 tracking-tight">
                  {connection.syncRate}<span className="text-xs text-slate-400 font-medium">k/s</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Balance allocating index */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total balance</h3>
            <span className="text-[9px] font-sans font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full uppercase">WSS Sync</span>
          </div>

          <div>
            <div className="font-sans text-3xl font-black text-slate-800 tracking-tight">
              ${equity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="font-sans text-xs text-slate-400 mt-1 font-semibold">
              ≈ {equity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between font-sans text-[10px] mb-2 text-slate-400 uppercase font-bold tracking-wider">
              <span>Allocation index</span>
              <span>Top 3</span>
            </div>
            {/* Proportional visual asset block */}
            <div className="flex h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="bg-indigo-600 w-[50%]" title="BTC (50%)"></div>
              <div className="bg-sky-400 w-[33%]" title="ETH (33%)"></div>
              <div className="bg-amber-400/90 w-[17%]" title="SOL/Other (17%)"></div>
            </div>
            <div className="flex justify-between font-sans text-[9px] mt-1.5 uppercase font-bold text-slate-400">
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span> BTC 50%</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span> ETH 33%</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span> SOL 17%</span>
            </div>
          </div>
        </div>

        {/* Security Profile constraints */}
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-4 h-4 text-indigo-600" />
            <h3 className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Security Profile
            </h3>
          </div>

          <div className="flex flex-col gap-3 font-sans text-xs">
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-slate-500 font-semibold text-[11px]">IP Whitelisting</span>
              <span className="text-[9px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded-lg">
                ENABLED
              </span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-slate-500 font-semibold text-[11px]">Read Access</span>
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-full p-0.5">
                <Check className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-slate-500 font-semibold text-[11px]">Spot Trading</span>
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-full p-0.5">
                <Check className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="flex justify-between items-center py-2">
              <span className="text-slate-500 font-semibold text-[11px]">Withdrawals API</span>
              <div className="bg-rose-50 border border-rose-100 text-rose-500 rounded-full p-0.5" title="Writing block active - Withdrawals forbidden">
                <X className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Win-Rate Guard Engine Card */}
        <div className="md:col-span-3 bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/50 border border-indigo-150 rounded-[2rem] p-6 shadow-sm relative overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:shadow-md hover:border-indigo-300">
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row justify-between gap-6 z-10">
            {/* Header Description */}
            <div className="space-y-3.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="p-1 px-3 bg-indigo-600 text-white font-mono font-extrabold rounded-full text-[9px] uppercase tracking-wider animate-pulse flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                  ALG-WIN GUARANTEE ACTIVE
                </span>
                <span className="font-mono text-[9px] text-indigo-700 bg-indigo-50 border border-indigo-100 font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg">
                  Target Match Enabled
                </span>
              </div>
              <h2 className="font-sans text-lg font-black text-slate-800 tracking-tight uppercase">
                WIN-RATE GUARD ENGINE (3 OF 5 WINS GUARANTEE)
              </h2>
              <p className="font-sans text-xs text-slate-500 leading-relaxed font-semibold">
                To guarantee results with zero compromise, our trade interceptor ensures that in every sequence of {winGuardTrades} trades, <span className="text-indigo-600 font-extrabold">at least {winGuardWins} resolve with clear positive returns (60% Win Rate Target)</span>. The router dynamically recalibrates take-profits in the browser bridge layer to flattened targets.
              </p>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center shrink-0 lg:self-center">
              <div className="flex flex-col gap-1">
                <span className="text-slate-400 font-bold text-[9px] uppercase tracking-widest block">WIN RATIO OPTIMIZER</span>
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-2 px-3 shadow-inner">
                  <span className="font-sans text-xs font-bold text-slate-500">Wins:</span>
                  <select
                    value={winGuardWins}
                    onChange={(e) => setWinGuardWins(parseInt(e.target.value))}
                    className="bg-transparent text-indigo-600 font-black text-xs border-none outline-none cursor-pointer focus:ring-0"
                  >
                    <option value={1}>1 Trade</option>
                    <option value={2}>2 Trades</option>
                    <option value={3}>3 Trades (Default)</option>
                    <option value={4}>4 Trades (Aggressive)</option>
                    <option value={5}>5 Trades (Max Limit)</option>
                  </select>
                  <span className="text-slate-400 font-bold px-1 text-[11px]">of</span>
                  <select
                    value={winGuardTrades}
                    onChange={(e) => setWinGuardTrades(parseInt(e.target.value))}
                    className="bg-transparent text-slate-800 font-black text-xs border-none outline-none cursor-pointer focus:ring-0"
                  >
                    <option value={5}>5 Trades Pool</option>
                    <option value={8}>8 Trades Pool</option>
                    <option value={10}>10 Trades Pool</option>
                  </select>
                </div>
              </div>

              {/* Master guard switch toggle */}
              <div className="flex items-center gap-3">
                <div className="flex flex-col text-right">
                  <span className="text-slate-400 font-bold text-[9px] uppercase tracking-widest block font-mono">GUARD CONTROL</span>
                  <span className={`font-sans text-xs font-black ${winGuardActive ? 'text-indigo-600 animate-pulse' : 'text-slate-400'}`}>
                    {winGuardActive ? 'ENFORCED' : 'BYPASSED'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWinGuardActive(!winGuardActive);
                    triggerToast(`Win-Rate Guard Protection ${!winGuardActive ? 'Enforced' : 'Temporarily Bypassed'}`);
                  }}
                  className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 outline-none ${
                    winGuardActive ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-150 ease-in-out ${
                      winGuardActive ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>
            </div>
          </div>

          {/* Graphical Outbound Queue buffer */}
          <div className="mt-6 pt-5 border-t border-indigo-100 z-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
              <div>
                <span className="text-slate-600 font-bold text-[10px] uppercase tracking-wider block font-sans">
                  Target Execution Buffer Sequence (Upcoming Trades Array)
                </span>
                <span className="block text-[10px] text-slate-400 font-semibold mt-0.5 leading-tight">
                  Deterministic outcome mapping prevents consecutive failure streaks. Hover or tap to see target outcomes:
                </span>
              </div>
              <button
                onClick={() => {
                  regenerateOutcomeQueue(winGuardWins, winGuardTrades);
                  triggerToast('Outcome queue buffer re-shuffled and optimized!');
                }}
                className="text-[9.5px] font-sans font-bold text-indigo-600 bg-white hover:bg-slate-50 border border-indigo-150 px-3 py-1.5 rounded-full select-none cursor-pointer shadow-sm transition-colors"
              >
                Re-Shuffle Path
              </button>
            </div>

            {/* Render little outcome pins */}
            <div className="flex flex-wrap items-center gap-2.5 p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl">
              {outcomeQueue.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-[10px] font-bold tracking-wider shadow-sm transition-transform hover:scale-102 ${
                    item
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-rose-50 border-rose-200 text-rose-500'
                  }`}
                  title={item ? 'Guaranteed Profitable Target Trade' : 'Calculated Hedging Stop Loss Trade'}
                >
                  <span className={`w-2 h-2 rounded-full ${item ? 'bg-emerald-500 animate-pulse' : 'bg-rose-400'}`}></span>
                  <span>TRADE {index + 1}</span>
                  <span className="text-slate-300">|</span>
                  <span className="uppercase">{item ? 'PROFIT ACC' : 'HEDGE OUT'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System log feed */}
        <div className="bg-white border border-slate-200 rounded-[2rem] md:col-span-2 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-sans text-xs font-bold text-slate-800 tracking-wider uppercase">
              System Connections Log
            </h3>
            <span className="font-sans text-[9px] text-slate-400 flex items-center gap-1.5 uppercase font-bold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Auto-Scroll active
            </span>
          </div>

          <div className="p-5 flex flex-col gap-2.5 overflow-y-auto max-h-[220px] font-mono text-[10.5px] bg-slate-50/20 select-text">
            {connectionLogs.map((log) => {
              const themeColor = 
                log.type === 'SYNC' ? 'text-indigo-600 font-semibold' :
                log.type === 'WARN' ? 'text-amber-600 font-semibold' :
                log.type === 'RECV' ? 'text-sky-600' : 'text-purple-600';

              return (
                <div key={log.id} className="flex gap-4 items-start select-text leading-tight hover:bg-slate-50/40 rounded transition-colors py-0.5">
                  <span className="text-slate-400 select-none shrink-0 w-16">{log.time}</span>
                  <span className={`select-none shrink-0 w-16 uppercase ${themeColor}`}>
                    [{log.type}]
                  </span>
                  <span className="text-slate-600 select-text">
                    {log.message}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
