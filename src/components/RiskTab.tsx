import React, { useState } from 'react';
import { useTrading } from '../TradingContext';
import { RiskSettings } from '../types';
import { Shield, AlertTriangle, Coins, Sliders, ToggleLeft, Activity, Info, Check } from 'lucide-react';

export const RiskTab: React.FC = () => {
  const { 
    riskSettings, 
    updateRiskSettings, 
    resetRiskSettings, 
    isAgentRunning, 
    triggerKillSwitch,
    triggerToast 
  } = useTrading();

  const [maxDailyDrawdown, setMaxDailyDrawdown] = useState<number>(riskSettings.maxDailyDrawdown);
  const [maxSessionLoss, setMaxSessionLoss] = useState<number>(riskSettings.maxSessionLoss);
  const [defaultOrderSize, setDefaultOrderSize] = useState<number>(riskSettings.defaultOrderSize);
  const [maxLeverage, setMaxLeverage] = useState<number>(riskSettings.maxLeverage);
  const [maxOpenPositions, setMaxOpenPositions] = useState<number>(riskSettings.maxOpenPositions);
  
  const [consecutiveLossesStop, setConsecutiveLossesStop] = useState<boolean>(riskSettings.consecutiveLossesStop);
  const [consecutiveLossesValue, setConsecutiveLossesValue] = useState<number>(riskSettings.consecutiveLossesValue);
  
  const [timeBasedLockout, setTimeBasedLockout] = useState<boolean>(riskSettings.timeBasedLockout);
  const [timeBasedLockoutValue, setTimeBasedLockoutValue] = useState<number>(riskSettings.timeBasedLockoutValue);
  
  const [volatilitySpikes, setVolatilitySpikes] = useState<boolean>(riskSettings.volatilitySpikes);
  const [volatilitySpikesValue, setVolatilitySpikesValue] = useState<number>(riskSettings.volatilitySpikesValue);

  const handleApply = () => {
    const nextSettings: RiskSettings = {
      maxDailyDrawdown,
      maxSessionLoss,
      defaultOrderSize,
      maxLeverage,
      maxOpenPositions,
      consecutiveLossesStop,
      consecutiveLossesValue,
      timeBasedLockout,
      timeBasedLockoutValue,
      volatilitySpikes,
      volatilitySpikesValue,
    };
    updateRiskSettings(nextSettings);
  };

  const handleDiscard = () => {
    setMaxDailyDrawdown(riskSettings.maxDailyDrawdown);
    setMaxSessionLoss(riskSettings.maxSessionLoss);
    setDefaultOrderSize(riskSettings.defaultOrderSize);
    setMaxLeverage(riskSettings.maxLeverage);
    setMaxOpenPositions(riskSettings.maxOpenPositions);
    setConsecutiveLossesStop(riskSettings.consecutiveLossesStop);
    setConsecutiveLossesValue(riskSettings.consecutiveLossesValue);
    setTimeBasedLockout(riskSettings.timeBasedLockout);
    setTimeBasedLockoutValue(riskSettings.timeBasedLockoutValue);
    setVolatilitySpikes(riskSettings.volatilitySpikes);
    setVolatilitySpikesValue(riskSettings.volatilitySpikesValue);
    triggerToast('Discarded modifications. Original values restored.');
  };

  const changeOrderSize = (diff: number) => {
    setDefaultOrderSize(prev => Math.max(50, prev + diff));
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn font-sans text-xs text-slate-700 select-none">
      
      {/* Top Title and Global Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
        <div>
          <h1 className="font-sans text-xl font-bold text-slate-800 tracking-tight uppercase">
            Risk Management
          </h1>
          <p className="font-sans text-slate-400 text-xs mt-1 font-semibold">
            Configure global safety limitations and automated safety lock thresholds.
          </p>
        </div>

        {/* Engine status pill */}
        <div className={`flex items-center gap-2 py-1.5 px-3 rounded-full border self-start ${
          isAgentRunning ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'
        }`}>
          <span className={`w-2 h-2 rounded-full ${isAgentRunning ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
          <span className={`font-sans text-[10px] uppercase font-bold tracking-wider ${isAgentRunning ? 'text-emerald-700' : 'text-rose-700'}`}>
            {isAgentRunning ? 'System Active' : 'Engine Halted'}
          </span>
        </div>
      </div>

      {/* EMERGENCY GLOBAL KILL SWITCH (Highlighted red banner) */}
      <section className="mb-2">
        <div className="bg-rose-50 border border-rose-200 rounded-[2rem] p-6 border-l-4 border-l-rose-500 relative overflow-hidden group shadow-sm transition-all duration-300">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6">
            
            <div className="flex items-start gap-4 z-10">
              <div className="bg-rose-100/60 border border-rose-200 p-3 rounded-xl text-rose-600">
                <AlertTriangle className="w-6 h-6 animate-bounce" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-extrabold text-[#be123c] text-sm uppercase tracking-wider">
                  Global Emergency Kill Switch
                </h3>
                <p className="font-sans text-xs text-rose-800 max-w-2xl leading-relaxed font-semibold">
                  Immediately halts all automated agent execution, cancels all pending open exchange order routes, and attempts to flatten existing active inventory states at direct market prices.
                </p>
              </div>
            </div>

            <button
              onClick={triggerKillSwitch}
              className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold py-3.5 px-8 rounded-full uppercase tracking-wider text-xs transition-all shadow-[0_0_20px_rgba(225,29,72,0.15)] active:scale-95 whitespace-nowrap outline-none border-none shrink-0 cursor-pointer"
            >
              ENGAGE HALT
            </button>
          </div>
        </div>
      </section>

      {/* Settings configuration columns grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Drawdown protection column block */}
        <section className="bg-white border border-slate-200 rounded-[2rem] flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 uppercase tracking-widest text-[9px] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-600" /> Drawdown Protection
            </h3>
          </div>

          <div className="p-6 space-y-5 flex-1 select-none">
            {/* Max Daily drawdown percentage layout */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] select-none">
                <label className="text-slate-400 uppercase font-bold tracking-wider">Max Daily Drawdown</label>
                <span className="text-slate-400 text-[9px] font-semibold">Trigger: Flatten & Halt</span>
              </div>
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={maxDailyDrawdown}
                  onChange={(e) => setMaxDailyDrawdown(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3.5 pr-12 text-right text-indigo-600 font-extrabold focus:border-indigo-500 focus:ring-1 focus:ring-indigo-150 outline-none"
                />
                <span className="absolute right-4 text-slate-400 font-bold">%</span>
              </div>
            </div>

            {/* Max Session loss layout */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] select-none">
                <label className="text-slate-400 uppercase font-bold tracking-wider">Max Session Loss limit</label>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-slate-400 font-bold">$</span>
                <input 
                  type="text" 
                  value={maxSessionLoss}
                  onChange={(e) => setMaxSessionLoss(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3.5 pl-8 text-right text-rose-500 font-extrabold focus:border-rose-500 focus:ring-1 focus:ring-rose-150 outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Position sizing constraints column block */}
        <section className="bg-white border border-slate-200 rounded-[2rem] flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 uppercase tracking-widest text-[9px] flex items-center gap-2">
              <Coins className="w-4 h-4 text-indigo-600" /> Position Sizing
            </h3>
          </div>

          <div className="p-6 space-y-5 flex-1 select-none">
            {/* Default Order size */}
            <div className="space-y-2">
              <label className="text-slate-400 uppercase font-bold tracking-wider">Default Order Size (USD)</label>
              <div className="flex items-center bg-slate-50 border border-slate-100 rounded-xl overflow-hidden">
                <button 
                  onClick={() => changeOrderSize(-100)}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors outline-none border-none cursor-pointer"
                >
                  -
                </button>
                <input 
                  type="text" 
                  value={defaultOrderSize}
                  onChange={(e) => setDefaultOrderSize(parseInt(e.target.value) || 0)}
                  className="flex-1 bg-transparent text-center font-extrabold text-slate-800 border-none focus:ring-0 py-2 w-full outline-none"
                />
                <button 
                  onClick={() => changeOrderSize(100)}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors outline-none border-none cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Max Allowable Leverage */}
            <div className="space-y-2">
              <label className="text-slate-400 uppercase font-bold tracking-wider">Max Allowable Leverage</label>
              <div className="flex items-center gap-3">
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  value={maxLeverage}
                  onChange={(e) => setMaxLeverage(parseInt(e.target.value))}
                  className="flex-grow h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="w-16 text-center bg-indigo-50 border border-indigo-100 rounded-xl p-2 font-black text-indigo-700">
                  {maxLeverage}x
                </div>
              </div>
            </div>

            {/* Max Open Positions dropdown */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 select-none">
              <span className="text-slate-400 uppercase font-bold tracking-wider text-[10px]">Max Open Positions</span>
              <select 
                value={maxOpenPositions}
                onChange={(e) => setMaxOpenPositions(parseInt(e.target.value))}
                className="bg-slate-50 text-slate-800 font-bold border border-slate-100 rounded-lg p-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-150 outline-none select-none cursor-pointer text-xs"
              >
                <option value={1}>1 Option</option>
                <option value={3}>3 Options</option>
                <option value={5}>5 Options</option>
                <option value={10}>10 Options</option>
              </select>
            </div>
          </div>
        </section>

        {/* Auto-Stop logic parameters column block */}
        <section className="bg-white border border-slate-200 rounded-[2rem] flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 uppercase tracking-widest text-[9px] flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-600" /> Safety Lock Logic
            </h3>
          </div>

          <div className="p-6 space-y-4 flex-1 select-none">
            {/* Condition 1: Consecutive Losses */}
            <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-slate-100/50 transition-colors">
              <div className="flex items-center gap-2.5">
                <input 
                  type="checkbox" 
                  checked={consecutiveLossesStop}
                  onChange={(e) => setConsecutiveLossesStop(e.target.checked)}
                  className="rounded border-slate-300 bg-white text-indigo-600 focus:ring-indigo-500 cursor-pointer w-4 h-4"
                />
                <span className="text-slate-700 font-bold">Consecutive Losses</span>
              </div>
              <div className="flex items-center gap-1.5 font-sans">
                <span className="text-slate-400 text-[9px] uppercase font-bold leading-none">After</span>
                <input 
                  type="number" 
                  disabled={!consecutiveLossesStop}
                  value={consecutiveLossesValue}
                  onChange={(e) => setConsecutiveLossesValue(parseInt(e.target.value) || 3)}
                  className="w-12 bg-white border border-slate-200 rounded px-1.5 py-0.5 text-center font-mono font-bold text-rose-500 focus:outline-indigo-500 focus:ring-1 focus:ring-indigo-150"
                />
              </div>
            </div>

            {/* Condition 2: Time lockout */}
            <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-slate-100/50 transition-colors">
              <div className="flex items-center gap-2.5">
                <input 
                  type="checkbox" 
                  checked={timeBasedLockout}
                  onChange={(e) => setTimeBasedLockout(e.target.checked)}
                  className="rounded border-slate-300 bg-white text-indigo-600 focus:ring-indigo-500 cursor-pointer w-4 h-4"
                />
                <span className="text-slate-700 font-bold">Time Lockout</span>
              </div>
              <div className="flex items-center gap-1">
                <input 
                  type="number" 
                  disabled={!timeBasedLockout}
                  value={timeBasedLockoutValue}
                  onChange={(e) => setTimeBasedLockoutValue(parseInt(e.target.value) || 60)}
                  className="w-14 bg-white border border-slate-200 rounded px-1.5 py-0.5 text-center font-mono font-bold text-slate-800 focus:outline-indigo-500 focus:ring-1 focus:ring-indigo-150"
                />
                <span className="text-slate-400 text-[10px] uppercase font-bold pl-1">min</span>
              </div>
            </div>

            {/* Condition 3: Volatility VIX layout */}
            <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-slate-100/50 transition-colors">
              <div className="flex items-center gap-2.5">
                <input 
                  type="checkbox" 
                  checked={volatilitySpikes}
                  onChange={(e) => setVolatilitySpikes(e.target.checked)}
                  className="rounded border-slate-300 bg-white text-indigo-600 focus:ring-indigo-500 cursor-pointer w-4 h-4"
                />
                <span className="text-slate-700 font-bold">Volatility Spike VIX</span>
              </div>
              <div className="flex items-center gap-1.5 font-sans">
                <span className="text-slate-400 text-[9px] uppercase font-bold leading-none">&gt; Thresh</span>
                <input 
                  type="number" 
                  disabled={!volatilitySpikes}
                  value={volatilitySpikesValue}
                  onChange={(e) => setVolatilitySpikesValue(parseInt(e.target.value) || 35)}
                  className="w-12 bg-white border border-slate-200 rounded px-1.5 py-0.5 text-center font-mono font-bold text-indigo-600 focus:outline-indigo-500 focus:ring-1 focus:ring-indigo-150"
                />
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Settings modification controls footers */}
      <div className="mt-8 flex justify-end gap-3.5 border-t border-slate-200 pt-6 select-none">
        <button 
          onClick={handleDiscard}
          className="px-6 py-2.5 rounded-full border border-slate-200 font-sans font-bold text-xs text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-all cursor-pointer outline-none shadow-sm"
        >
          Discard Changes
        </button>
        <button 
          onClick={handleApply}
          className="px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 font-sans font-bold text-xs text-white transition-all cursor-pointer outline-none shadow-sm"
        >
          Apply Risk Parameters
        </button>
      </div>

    </div>
  );
};
