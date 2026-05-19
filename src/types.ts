export type ActiveTab = 'terminal' | 'history' | 'agents' | 'execute' | 'risk';

export interface Signal {
  id: string;
  time: string;
  asset: string;
  side: 'LONG' | 'SHORT';
  price: number;
  status: 'FILLED' | 'CLOSED' | 'PENDING';
  size: number;
}

export interface Trade {
  id: string;
  asset: string;
  side: 'LONG' | 'SHORT';
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  time: string;
}

export interface Connection {
  exchange: string;
  endpoint: string;
  status: 'HEALTHY' | 'DEGRADED' | 'DISCONNECTED';
  latency: number;
  uptime: number;
  syncRate: number;
  apiKey: string;
  apiSecret: string;
}

export interface RiskSettings {
  maxDailyDrawdown: number;
  maxSessionLoss: number;
  defaultOrderSize: number;
  maxLeverage: number;
  maxOpenPositions: number;
  consecutiveLossesStop: boolean;
  consecutiveLossesValue: number;
  timeBasedLockout: boolean;
  timeBasedLockoutValue: number;
  volatilitySpikes: boolean;
  volatilitySpikesValue: number;
}

export interface LogItem {
  id: string;
  time: string;
  type: 'AGENT' | 'EXEC' | 'FILL' | 'SCAN' | 'SYNC' | 'INFO' | 'WARN' | 'RECV';
  message: string;
}

export interface OrderBookItem {
  price: number;
  size: number;
  intensity: number; // For visualization width percentage
}
