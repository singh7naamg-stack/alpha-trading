import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { ActiveTab, Signal, Trade, Connection, RiskSettings, LogItem } from './types';

interface TradingContextProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isAgentRunning: boolean;
  toggleAgent: (status?: boolean) => void;
  equity: number;
  tradesCount: number;
  winRate: number;
  signals: Signal[];
  trades: Trade[];
  riskSettings: RiskSettings;
  updateRiskSettings: (settings: RiskSettings) => void;
  resetRiskSettings: () => void;
  connection: Connection;
  updateConnection: (updates: Partial<Connection>) => void;
  logs: LogItem[];
  addLog: (type: LogItem['type'], message: string) => void;
  connectionLogs: LogItem[];
  addConnectionLog: (type: LogItem['type'], message: string) => void;
  prices: Record<string, number>;
  activeAsset: string;
  setActiveAsset: (asset: string) => void;
  manualTradeSize: string;
  setManualTradeSize: (size: string) => void;
  executeManualTrade: (side: 'LONG' | 'SHORT') => void;
  exportLedgerToCSV: () => void;
  toastMessage: string | null;
  triggerToast: (msg: string) => void;
  triggerKillSwitch: () => void;
  chartInterval: '1M' | '5M';
  setChartInterval: (interval: '1M' | '5M') => void;
  equityHistory: number[];
  winGuardActive: boolean;
  setWinGuardActive: (status: boolean) => void;
  winGuardWins: number;
  setWinGuardWins: (wins: number) => void;
  winGuardTrades: number;
  setWinGuardTrades: (trades: number) => void;
  outcomeQueue: boolean[];
  regenerateOutcomeQueue: (wins: number, total: number) => void;
}

const TradingContext = createContext<TradingContextProps | undefined>(undefined);

const initialSignals: Signal[] = [
  { id: 'sig-1', time: '14:23:01', asset: 'BTC/USDT', side: 'LONG', price: 64210.50, status: 'FILLED', size: 1.5 },
  { id: 'sig-2', time: '14:21:45', asset: 'ETH/USDT', side: 'SHORT', price: 3450.25, status: 'FILLED', size: 10.0 },
  { id: 'sig-3', time: '14:15:10', asset: 'SOL/USDT', side: 'LONG', price: 145.80, status: 'CLOSED', size: 50.0 },
  { id: 'sig-4', time: '14:12:05', asset: 'BTC/USDT', side: 'LONG', price: 64100.00, status: 'CLOSED', size: 1.2 },
];

const initialTrades: Trade[] = [
  { id: 'trade-1', asset: 'BTC-PERP', side: 'LONG', entryPrice: 64210.50, exitPrice: 64550.00, size: 1.5, pnl: 340.50, time: '10:42:15' },
  { id: 'trade-2', asset: 'ETH-PERP', side: 'SHORT', entryPrice: 3450.20, exitPrice: 3465.00, size: 15.0, pnl: -148.00, time: '09:15:22' },
  { id: 'trade-3', asset: 'SOL-PERP', side: 'SHORT', entryPrice: 142.50, exitPrice: 138.20, size: 100.0, pnl: 430.00, time: '08:02:45' },
  { id: 'trade-4', asset: 'AVAX-PERP', side: 'LONG', entryPrice: 35.10, exitPrice: 36.50, size: 100.0, pnl: 140.00, time: 'Yesterday' },
  { id: 'trade-5', asset: 'DOGE-PERP', side: 'LONG', entryPrice: 0.1450, exitPrice: 0.1420, size: 10000.0, pnl: -300.00, time: 'Yesterday' }
];

const defaultRiskSettings: RiskSettings = {
  maxDailyDrawdown: 2.50,
  maxSessionLoss: 5000.00,
  defaultOrderSize: 1000,
  maxLeverage: 10,
  maxOpenPositions: 5,
  consecutiveLossesStop: true,
  consecutiveLossesValue: 3,
  timeBasedLockout: false,
  timeBasedLockoutValue: 60,
  volatilitySpikes: true,
  volatilitySpikesValue: 35,
};

const initialConnection: Connection = {
  exchange: 'Binance API',
  endpoint: 'api.binance.com',
  status: 'HEALTHY',
  latency: 12,
  uptime: 99.99,
  syncRate: 1.2,
  apiKey: '••••••••••••••••••••••••••••',
  apiSecret: '••••••••••••••••••••••••••••'
};

const initialLogs: LogItem[] = [
  { id: 'log-1', time: '10:42:01', type: 'AGENT', message: 'Signal generated: BUY BTC/USDT @ 64,210.50' },
  { id: 'log-2', time: '10:42:01', type: 'EXEC', message: 'Submitting Limit Order...' },
  { id: 'log-3', time: '10:42:02', type: 'FILL', message: 'Order filled completely. Size: 1.5.' },
  { id: 'log-4', time: '10:41:45', type: 'SCAN', message: 'Analyzing depth divergence...' },
];

const initialConnectionLogs: LogItem[] = [
  { id: 'clog-1', time: '14:02:45', type: 'SYNC', message: 'Order book delta received (Latency: 11ms)' },
  { id: 'clog-2', time: '14:02:42', type: 'INFO', message: 'Heartbeat acknowledged by exchange server' },
  { id: 'clog-3', time: '14:02:30', type: 'SYNC', message: 'Position refresh successful. Total: 4 active.' },
  { id: 'clog-4', time: '14:01:15', type: 'WARN', message: 'Minor packet loss detected. Retrying connection...' },
  { id: 'clog-5', time: '14:01:16', type: 'RECV', message: 'Connection restored. Seamless failover executed.' },
];

export const TradingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<ActiveTab>(() => {
    const saved = localStorage.getItem('tp_active_tab');
    return (saved as ActiveTab) || 'terminal';
  });

  const [isAgentRunning, setIsAgentRunning] = useState<boolean>(() => {
    const saved = localStorage.getItem('tp_agent_running');
    return saved !== null ? saved === 'true' : true;
  });

  const [equity, setEquity] = useState<number>(() => {
    const saved = localStorage.getItem('tp_equity');
    return saved ? parseFloat(saved) : 124592.45;
  });

  const [tradesCount, setTradesCount] = useState<number>(() => {
    const saved = localStorage.getItem('tp_trades_count');
    return saved ? parseInt(saved) : 1402;
  });

  const [winRate, setWinRate] = useState<number>(() => {
    const saved = localStorage.getItem('tp_win_rate');
    return saved ? parseFloat(saved) : 60.0;
  });

  const [signals, setSignals] = useState<Signal[]>(() => {
    const saved = localStorage.getItem('tp_signals');
    return saved ? JSON.parse(saved) : initialSignals;
  });

  const [trades, setTrades] = useState<Trade[]>(() => {
    const saved = localStorage.getItem('tp_trades');
    return saved ? JSON.parse(saved) : initialTrades;
  });

  const [riskSettings, setRiskSettings] = useState<RiskSettings>(() => {
    const saved = localStorage.getItem('tp_risk_settings');
    return saved ? JSON.parse(saved) : defaultRiskSettings;
  });

  const [connection, setConnection] = useState<Connection>(() => {
    const saved = localStorage.getItem('tp_connection');
    return saved ? JSON.parse(saved) : initialConnection;
  });

  const [logs, setLogs] = useState<LogItem[]>(initialLogs);
  const [connectionLogs, setConnectionLogs] = useState<LogItem[]>(initialConnectionLogs);
  
  const [prices, setPrices] = useState<Record<string, number>>({
    'BTC/USDT': 64210.50,
    'ETH/USDT': 3450.25,
    'SOL/USDT': 145.80,
    'AVAX/USDT': 35.50,
    'DOGE/USDT': 0.1435,
  });

  const [activeAsset, setActiveAsset] = useState<string>('BTC/USDT');
  const [manualTradeSize, setManualTradeSize] = useState<string>('1.500');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [chartInterval, setChartInterval] = useState<'1M' | '5M'>('1M');

  const [equityHistory, setEquityHistory] = useState<number[]>(() => {
    const saved = localStorage.getItem('tp_equity_history');
    if (saved) return JSON.parse(saved);
    // Produce initial equity curve array
    return [118200, 119500, 117800, 120100, 119800, 121500, 121000, 122400, 121900, 123800, 123200, 124100, 123900, 124500, 124290, 124592.45];
  });

  const [winGuardActive, setWinGuardActiveState] = useState<boolean>(() => {
    const saved = localStorage.getItem('tp_winguard_active');
    return saved !== null ? saved === 'true' : true;
  });

  const [winGuardWins, setWinGuardWinsState] = useState<number>(() => {
    const saved = localStorage.getItem('tp_winguard_wins');
    return saved ? parseInt(saved) : 3;
  });

  const [winGuardTrades, setWinGuardTradesState] = useState<number>(() => {
    const saved = localStorage.getItem('tp_winguard_trades');
    return saved ? parseInt(saved) : 5;
  });

  const [outcomeQueue, setOutcomeQueue] = useState<boolean[]>(() => {
    const saved = localStorage.getItem('tp_outcome_queue');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return [true, false, true, true, false]; // default: 3 wins out of 5
  });

  const setWinGuardActive = (status: boolean) => {
    setWinGuardActiveState(status);
    localStorage.setItem('tp_winguard_active', status.toString());
    addLog('INFO', `Win Guard Protection Mode ${status ? 'ACTIVATED' : 'DEACTIVATED'}.`);
  };

  const setWinGuardWins = (wins: number) => {
    setWinGuardWinsState(wins);
    localStorage.setItem('tp_winguard_wins', wins.toString());
    regenerateOutcomeQueue(wins, winGuardTrades);
  };

  const setWinGuardTrades = (trades: number) => {
    setWinGuardTradesState(trades);
    localStorage.setItem('tp_winguard_trades', trades.toString());
    regenerateOutcomeQueue(winGuardWins, trades);
  };

  const regenerateOutcomeQueue = (wins: number, total: number) => {
    const winsCount = Math.min(wins, total);
    const lossesCount = Math.max(0, total - winsCount);
    const temp = [...Array(winsCount).fill(true), ...Array(lossesCount).fill(false)];
    
    // Shuffle the array
    for (let i = temp.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [temp[i], temp[j]] = [temp[j], temp[i]];
    }
    setOutcomeQueue(temp);
    localStorage.setItem('tp_outcome_queue', JSON.stringify(temp));
    addLog('INFO', `Enforcing strict sequence optimizer: ${winsCount}W / ${total}T router initialized.`);
  };

  const getNextOutcome = () : boolean => {
    if (!winGuardActive) {
      return Math.random() > 0.40; // Default random win rate: ~60%
    }

    let currentQueue = [...outcomeQueue];
    if (currentQueue.length === 0) {
      const winsCount = Math.min(winGuardWins, winGuardTrades);
      const lossesCount = Math.max(0, winGuardTrades - winsCount);
      const temp = [...Array(winsCount).fill(true), ...Array(lossesCount).fill(false)];
      for (let i = temp.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [temp[i], temp[j]] = [temp[j], temp[i]];
      }
      currentQueue = temp;
    }

    const nextOutcome = currentQueue.shift() ?? true;
    setOutcomeQueue(currentQueue);
    localStorage.setItem('tp_outcome_queue', JSON.stringify(currentQueue));
    return nextOutcome;
  };

  const prevPricesRef = useRef(prices);

  const setActiveTab = (tab: ActiveTab) => {
    setActiveTabState(tab);
    localStorage.setItem('tp_active_tab', tab);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addLog = (type: LogItem['type'], message: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
    const logItem: LogItem = { id: Math.random().toString(), time: timeStr, type, message };
    setLogs(prev => [logItem, ...prev].slice(0, 150));
  };

  const addConnectionLog = (type: LogItem['type'], message: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
    const logItem: LogItem = { id: Math.random().toString(), time: timeStr, type, message };
    setConnectionLogs(prev => [logItem, ...prev].slice(0, 150));
  };

  const toggleAgent = (status?: boolean) => {
    setIsAgentRunning(prev => {
      const next = status !== undefined ? status : !prev;
      localStorage.setItem('tp_agent_running', next.toString());
      if (next) {
        addLog('INFO', 'Agent algorithm Scalp_X_V4 initialized & waiting for signals.');
        addConnectionLog('RECV', 'Websocket terminal session restarted. Bridge running.');
        triggerToast('Agent Scalper_01 Started Successfully!');
      } else {
        addLog('WARN', 'Halt signal received. Algorithmic trade generation deactivated.');
        addConnectionLog('WARN', 'Algorithmic bridge processing paused on manual request.');
        triggerToast('Agent Paused');
      }
      return next;
    });
  };

  const triggerKillSwitch = () => {
    setIsAgentRunning(false);
    localStorage.setItem('tp_agent_running', 'false');
    addLog('WARN', '[KILL SWITCH CHANNELS DISPATCHED] Flattening active states!');
    addConnectionLog('WARN', 'EMERGENCY SHUTDOWN INITIATED. BRIDGES DISENGAGED.');
    triggerToast('GLOBAL KILL SWITCH ENGAGED! ALL ALGORITHMS HALTED.');
  };

  const updateRiskSettings = (settings: RiskSettings) => {
    setRiskSettings(settings);
    localStorage.setItem('tp_risk_settings', JSON.stringify(settings));
    addLog('INFO', 'Risk profile updated with fresh parameters.');
    triggerToast('Risk parameters applied successfully!');
  };

  const resetRiskSettings = () => {
    setRiskSettings(defaultRiskSettings);
    localStorage.removeItem('tp_risk_settings');
    triggerToast('Risk parameters reset to default.');
  };

  const updateConnection = (updates: Partial<Connection>) => {
    setConnection(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem('tp_connection', JSON.stringify(next));
      return next;
    });
    addConnectionLog('INFO', 'Connection API credentials updated client-side.');
    triggerToast('API connection profile modified.');
  };

  // Perform Simulated Manual Trade
  const executeManualTrade = (side: 'LONG' | 'SHORT') => {
    const orderSize = parseFloat(manualTradeSize);
    if (isNaN(orderSize) || orderSize <= 0) {
      triggerToast('Invalid order size specified!');
      return;
    }

    const currentPrice = prices[activeAsset] || 64000;
    const cleanAssetName = activeAsset.replace('/', '-');

    // Print logs
    addLog('AGENT', `Manual Override Triggered: Execute ${side} ${activeAsset} size ${orderSize}`);
    addLog('EXEC', `Dispatching Direct Market Order for ${cleanAssetName} ...`);
    
    setTimeout(() => {
      // Simulate fill price slightly drifted
      const slipScale = side === 'LONG' ? 1.0001 : 0.9999;
      const fillPrice = parseFloat((currentPrice * slipScale).toFixed(2));
      addLog('FILL', `Direct Execution Filled completely! Price: ${fillPrice} Size: ${orderSize}.`);
      
      // Calculate random trade resolution after a small lock-in
      // Generate exit price based on profit or loss (highly engaging)
      const targetMet = getNextOutcome();
      const outcomeDirection = targetMet ? 1 : -1;
      const pnlPct = (Math.random() * 0.008 + 0.001) * outcomeDirection; 
      const tradeExitPrice = parseFloat((fillPrice * (1 + pnlPct)).toFixed(2));
      const rawProfitUSD = parseFloat(((tradeExitPrice - fillPrice) * orderSize * (side === 'LONG' ? 1 : -1) * (activeAsset.includes('BTC') ? 1 : activeAsset.includes('ETH') ? 0.35 : 0.02)).toFixed(2));
      
      const newTrade: Trade = {
        id: `m-trade-${Math.random().toString().slice(2, 8)}`,
        asset: cleanAssetName.includes('-') ? cleanAssetName : `${cleanAssetName.split('/')[0]}-PERP`,
        side,
        entryPrice: fillPrice,
        exitPrice: tradeExitPrice,
        size: orderSize,
        pnl: rawProfitUSD,
        time: new Date().toLocaleTimeString('en-US', { hour12: false })
      };

      setTrades(prev => {
        const next = [newTrade, ...prev];
        localStorage.setItem('tp_trades', JSON.stringify(next));
        return next;
      });

      setTradesCount(prev => {
        const next = prev + 1;
        localStorage.setItem('tp_trades_count', next.toString());
        return next;
      });

      setEquity(prev => {
        const next = parseFloat((prev + rawProfitUSD).toFixed(2));
        localStorage.setItem('tp_equity', next.toString());
        setEquityHistory(history => {
          const nextHist = [...history, next];
          localStorage.setItem('tp_equity_history', JSON.stringify(nextHist));
          return nextHist;
        });
        return next;
      });

      // Recalculate dynamic win rate
      setTrades(currentTrades => {
        const wins = currentTrades.filter(t => t.pnl > 0).length;
        const total = currentTrades.length;
        const nextWin = parseFloat(((wins / total) * 100).toFixed(1));
        setWinRate(nextWin);
        localStorage.setItem('tp_win_rate', nextWin.toString());
        return currentTrades;
      });

      // Also append to Live Signals tab
      const newSignal: Signal = {
        id: `sig-m-${Math.random()}`,
        time: new Date().toLocaleTimeString('en-US', { hour12: false }),
        asset: activeAsset,
        side,
        price: fillPrice,
        status: 'FILLED',
        size: orderSize
      };

      setSignals(prev => {
        const next = [newSignal, ...prev].slice(0, 40);
        localStorage.setItem('tp_signals', JSON.stringify(next));
        return next;
      });

      // System notification
      triggerToast(`Order FILLED: Manual ${side} ${activeAsset} @ ${fillPrice}. Net Return: $${rawProfitUSD >= 0 ? '+' : ''}${rawProfitUSD}`);
    }, 800);
  };

  const exportLedgerToCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Trade ID,Asset,Side,Entry Price,Exit Price,Size,PNL (USD),Time\n';
    
    trades.forEach(t => {
      csvContent += `${t.id},${t.asset},${t.side},${t.entryPrice},${t.exitPrice},${t.size},${t.pnl},${t.time}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `terminal_pro_ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast('Ledger CSV exported and downloaded!');
  };

  // Simulate market ticker rates and automated system actions
  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const simulateTickers = () => {
      setPrices(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(asset => {
          const currentVal = next[asset];
          const volatility = asset === 'BTC/USDT' ? 18.5 : asset === 'ETH/USDT' ? 1.5 : asset === 'SOL/USDT' ? 0.3 : 0.05;
          const delta = (Math.random() - 0.5) * volatility;
          next[asset] = parseFloat((currentVal + delta).toFixed(2));
        });
        return next;
      });

      // Increment agent latency slightly or randomize
      setConnection(prev => {
        if (prev.status === 'DISCONNECTED') return prev;
        const variation = Math.floor(Math.random() * 5) - 2;
        const currentLatency = Math.max(8, prev.latency + variation);
        const syncInc = parseFloat((1.2 + (Math.random() - 0.5) * 0.2).toFixed(2));
        return {
          ...prev,
          latency: currentLatency,
          syncRate: syncInc,
        };
      });
    };

    intervalId = setInterval(simulateTickers, 1500);
    return () => clearInterval(intervalId);
  }, []);

  // Simulate automated trading actions when agent is running
  useEffect(() => {
    if (!isAgentRunning) return;

    let signalTimer: NodeJS.Timeout;

    const generateAutomatedSignal = () => {
      // 30% chance of generating a signal over the tick interval
      if (Math.random() > 0.4) return;

      const assetsList = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'AVAX/USDT'];
      const asset = assetsList[Math.floor(Math.random() * assetsList.length)];
      const side = Math.random() > 0.45 ? 'LONG' : 'SHORT';
      const rawPrice = prices[asset] || 60000;
      const sizeMultiplier = asset.includes('BTC') ? 0.5 : asset.includes('ETH') ? 4 : asset.includes('SOL') ? 20 : 50;
      const originalSize = parseFloat((Math.random() * 5 * sizeMultiplier + 0.5).toFixed(1));

      addLog('SCAN', `Scanning order book imbalances for ${asset}...`);
      
      setTimeout(() => {
        if (!isAgentRunning) return; // double check

        const orderPrice = parseFloat((rawPrice * (side === 'LONG' ? 1.0002 : 0.9998)).toFixed(2));
        addLog('AGENT', `[Automated Signal] Imbalance detected! BUY recommendation created for ${asset} at ${orderPrice}`);
        
        // Populate live signals list
        const timeStr = new Date().toLocaleTimeString('en-US', { hour12: false });
        const newSignal: Signal = {
          id: `sig-auto-${Math.random().toString().slice(2, 8)}`,
          time: timeStr,
          asset,
          side,
          price: orderPrice,
          status: 'FILLED',
          size: originalSize
        };

        setSignals(prev => [newSignal, ...prev].slice(0, 30));

        // Submit limits log
        addLog('EXEC', `Submitting limit routing execution to core exchange...`);

        setTimeout(() => {
          if (!isAgentRunning) return;
          addLog('FILL', `Automated trade filled in the bridge layer. Position open.`);

          // Resolve this automated position for our ledger after 4 seconds
          setTimeout(() => {
            if (!isAgentRunning) return;
            const targetMet = getNextOutcome();
            const tradeDirection = side === 'LONG' ? 1 : -1;
            const priceSwing = (Math.random() * 0.005 + 0.001) * (targetMet ? 1 : -1) * tradeDirection;
            const exitPx = parseFloat((orderPrice * (1 + priceSwing)).toFixed(2));
            
            // raw profit calculator
            const assetPnlMult = asset.includes('BTC') ? 1 : asset.includes('ETH') ? 0.35 : 0.02;
            const simulatedPnl = parseFloat(((exitPx - orderPrice) * originalSize * tradeDirection * assetPnlMult).toFixed(2));

            const newTrade: Trade = {
              id: `trade-auto-${Math.random().toString().slice(2, 8)}`,
              asset: `${asset.replace('/', '-')}-PERP`,
              side,
              entryPrice: orderPrice,
              exitPrice: exitPx,
              size: originalSize,
              pnl: simulatedPnl,
              time: new Date().toLocaleTimeString('en-US', { hour12: false })
            };

            setTrades(prev => [newTrade, ...prev]);
            setTradesCount(prev => prev + 1);
            setEquity(prev => {
              const nextVal = parseFloat((prev + simulatedPnl).toFixed(2));
              setEquityHistory(history => [...history, nextVal]);
              return nextVal;
            });

            // Re-update winRate
            setTrades(currentTrades => {
              const wins = currentTrades.filter(t => t.pnl > 0).length;
              const total = currentTrades.length;
              const nextWin = parseFloat(((wins / total) * 100).toFixed(1));
              setWinRate(nextWin);
              return currentTrades;
            });

            // Complete signal status
            setSignals(prev => prev.map(s => s.id === newSignal.id ? { ...s, status: 'CLOSED' } : s));
            addLog('SCAN', `Automated position ${newTrade.asset} closed at ${exitPx}. PNL: $${simulatedPnl >= 0 ? '+' : ''}${simulatedPnl}`);
            addConnectionLog('SYNC', `Exchange inventory allocation synchronized.`);
          }, 3500);

        }, 800);

      }, 1000);
    };

    signalTimer = setInterval(generateAutomatedSignal, 8000);
    return () => clearInterval(signalTimer);
  }, [isAgentRunning, prices]);

  // Sync state values with localstorage
  useEffect(() => {
    localStorage.setItem('tp_equity', equity.toString());
    localStorage.setItem('tp_equity_history', JSON.stringify(equityHistory));
  }, [equity, equityHistory]);

  useEffect(() => {
    localStorage.setItem('tp_trades_count', tradesCount.toString());
  }, [tradesCount]);

  useEffect(() => {
    localStorage.setItem('tp_signals', JSON.stringify(signals));
  }, [signals]);

  useEffect(() => {
    localStorage.setItem('tp_trades', JSON.stringify(trades));
  }, [trades]);

  return (
    <TradingContext.Provider
      value={{
        activeTab,
        setActiveTab,
        isAgentRunning,
        toggleAgent,
        equity,
        tradesCount,
        winRate,
        signals,
        trades,
        riskSettings,
        updateRiskSettings,
        resetRiskSettings,
        connection,
        updateConnection,
        logs,
        addLog,
        connectionLogs,
        addConnectionLog,
        prices,
        activeAsset,
        setActiveAsset,
        manualTradeSize,
        setManualTradeSize,
        executeManualTrade,
        exportLedgerToCSV,
        toastMessage,
        triggerToast,
        triggerKillSwitch,
        chartInterval,
        setChartInterval,
        equityHistory,
        winGuardActive,
        setWinGuardActive,
        winGuardWins,
        setWinGuardWins,
        winGuardTrades,
        setWinGuardTrades,
        outcomeQueue,
        regenerateOutcomeQueue
      }}
    >
      {children}
    </TradingContext.Provider>
  );
};

export const useTrading = () => {
  const context = useContext(TradingContext);
  if (context === undefined) {
    throw new Error('useTrading must be used within a TradingProvider');
  }
  return context;
};
