import React from 'react';
import { TradingProvider, useTrading } from './TradingContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { TerminalTab } from './components/TerminalTab';
import { HistoryTab } from './components/HistoryTab';
import { AgentsTab } from './components/AgentsTab';
import { ExecuteTab } from './components/ExecuteTab';
import { RiskTab } from './components/RiskTab';
import { Terminal as TerminalIcon, History as HistoryIcon, Radio, Zap, ShieldAlert, Sparkles } from 'lucide-react';

function DashboardContent() {
  const { activeTab, setActiveTab, toastMessage } = useTrading();

  // Render the appropriate active tab based on context state
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'terminal':
        return <TerminalTab />;
      case 'history':
        return <HistoryTab />;
      case 'agents':
        return <AgentsTab />;
      case 'execute':
        return <ExecuteTab />;
      case 'risk':
        return <RiskTab />;
      default:
        return <TerminalTab />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans transition-all duration-300">
      
      {/* Top Header */}
      <Header />

      {/* Main Container Wrapper */}
      <div className="flex flex-1 pt-14 pb-20 md:pb-4 relative w-full h-full">
        
        {/* Navigation Sidebar (Desktop view) */}
        <Sidebar />

        {/* Content Wrapper Stage */}
        <main className="flex-grow md:ml-72 min-h-[calc(100vh-3.5rem)] overflow-y-auto px-4 py-4 md:px-8 md:py-6">
          <div className="max-w-7xl mx-auto w-full pb-4">
            {renderActiveTab()}
          </div>
        </main>
      </div>

      {/* Mobile Friendly Bottom Sticky Navigation Bar viewports */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 flex justify-around items-center h-16 px-2 pb-safe shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
        
        {/* Tab 1: Terminal */}
        <button
          onClick={() => setActiveTab('terminal')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer ${
            activeTab === 'terminal' 
              ? 'text-indigo-600 font-bold scale-115' 
              : 'text-slate-400 opacity-70 hover:opacity-100'
          }`}
        >
          <TerminalIcon className="w-5 h-5 mb-0.5" />
          <span className="text-[9px] font-mono tracking-wide uppercase">Terminal</span>
        </button>

        {/* Tab 2: History */}
        <button
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer ${
            activeTab === 'history' 
              ? 'text-indigo-600 font-bold scale-115' 
              : 'text-slate-400 opacity-70 hover:opacity-100'
          }`}
        >
          <HistoryIcon className="w-5 h-5 mb-0.5" />
          <span className="text-[9px] font-mono tracking-wide uppercase">History</span>
        </button>

        {/* Tab 3: Execute */}
        <button
          onClick={() => setActiveTab('execute')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer ${
            activeTab === 'execute' 
              ? 'text-indigo-600 font-bold scale-115' 
              : 'text-slate-400 opacity-70 hover:opacity-100'
          }`}
        >
          <Zap className="w-5 h-5 mb-0.5" />
          <span className="text-[9px] font-mono tracking-wide uppercase">Execute</span>
        </button>

        {/* Tab 4: Connections/Agents */}
        <button
          onClick={() => setActiveTab('agents')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer ${
            activeTab === 'agents' 
              ? 'text-indigo-600 font-bold scale-115' 
              : 'text-slate-400 opacity-70 hover:opacity-100'
          }`}
        >
          <Radio className="w-5 h-5 mb-0.5" />
          <span className="text-[9px] font-mono tracking-wide uppercase">Agents</span>
        </button>

        {/* Tab 5: Risk Parameters */}
        <button
          onClick={() => setActiveTab('risk')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer ${
            activeTab === 'risk' 
              ? 'text-indigo-600 font-bold scale-115' 
              : 'text-slate-400 opacity-70 hover:opacity-100'
          }`}
        >
          <ShieldAlert className="w-5 h-5 mb-0.5" />
          <span className="text-[9px] font-mono tracking-wide uppercase">Risk</span>
        </button>

      </nav>

      {/* Floating Glowing Success Toast system notifications */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-6 z-50 animate-slideUp bg-white border border-slate-200 rounded-2xl px-5 py-3.5 shadow-lg flex items-center gap-3 select-none">
          <div className="text-indigo-600 p-1.5 bg-indigo-50 rounded-full">
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="font-sans text-xs font-semibold text-slate-800">{toastMessage}</p>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <TradingProvider>
      <DashboardContent />
    </TradingProvider>
  );
}
