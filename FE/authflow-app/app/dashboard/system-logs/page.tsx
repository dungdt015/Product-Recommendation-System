'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Cpu, Database, Zap, Search, Play, Pause, RotateCcw, 
  Trash2, Download, ShieldCheck, Activity, AlertCircle, Globe, Hexagon 
} from 'lucide-react';

interface LogItem {
  id: number;
  time: string;
  type: 'INFO' | 'WARN' | 'ERROR' | 'CRITICAL';
  userId: string;
  productId: string;
  action: string;
}

const INITIAL_LOGS: LogItem[] = [
  { id: 1, time: '14:20:01', type: 'INFO', userId: 'usr_882', productId: 'p_9901', action: 'LOGIN' },
  { id: 2, time: '14:20:05', type: 'INFO', userId: 'usr_882', productId: 'p_2234', action: 'VIEW' },
  { id: 3, time: '14:21:12', type: 'WARN', userId: 'usr_412', productId: 'p_0012', action: 'REMOVE_FROM_CART' },
  { id: 4, time: '14:22:30', type: 'INFO', userId: 'usr_009', productId: 'p_5541', action: 'ADD_TO_CART' },
  { id: 5, time: '14:23:45', type: 'INFO', userId: 'usr_009', productId: 'p_5541', action: 'PURCHASE' },
  { id: 6, time: '14:24:10', type: 'ERROR', userId: 'usr_771', productId: 'p_9901', action: 'LOGIN' },
  { id: 7, time: '14:25:02', type: 'INFO', userId: 'usr_123', productId: 'p_4482', action: 'VIEW' },
  { id: 8, time: '14:25:55', type: 'INFO', userId: 'usr_123', productId: 'p_4482', action: 'ADD_TO_CART' },
  { id: 9, time: '14:26:15', type: 'CRITICAL', userId: 'sys_root', productId: 'Internal_db', action: 'LOGOUT' },
  { id: 10, time: '14:27:01', type: 'INFO', userId: 'usr_556', productId: 'p_1120', action: 'VIEW' },
];

const MOCK_ACTIONS = ['LOGIN', 'VIEW', 'ADD_TO_CART', 'PURCHASE', 'CHECKOUT', 'UPDATE_PROFILE', 'LOGOUT'];
const MOCK_TYPES: ('INFO' | 'WARN' | 'ERROR' | 'CRITICAL')[] = ['INFO', 'INFO', 'INFO', 'WARN', 'ERROR', 'INFO'];

export default function NeuralLogSystemMonitor() {
  const [logs, setLogs] = useState<LogItem[]>(INITIAL_LOGS);
  const [isLive, setIsLive] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Hiệu ứng giả lập Real-time Stream log tự động cuộn
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const randomType = MOCK_TYPES[Math.floor(Math.random() * MOCK_TYPES.length)];
      const randomUser = `usr_${Math.floor(100 + Math.random() * 900)}`;
      const randomProd = `p_${Math.floor(1000 + Math.random() * 9000)}`;
      const randomAction = MOCK_ACTIONS[Math.floor(Math.random() * MOCK_ACTIONS.length)];

      const newLog: LogItem = {
        id: Date.now(),
        time: timeStr,
        type: randomType,
        userId: randomUser,
        productId: randomProd,
        action: randomAction,
      };

      setLogs((prev) => [...prev, newLog]);
    }, 2500);

    return () => clearInterval(interval);
  }, [isLive]);

  // Auto-scroll xuống dòng log mới nhất
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Lọc log theo thanh Search
  const filteredLogs = logs.filter(log => 
    log.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.productId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#07090f] font-mono text-cyan-400 flex flex-col justify-between p-4 select-none">
      
      {/* ================= 1. TOP HEADER BAR ================= */}
      <header className="h-12 bg-[#0c101d] border border-gray-800/80 rounded-xl px-5 flex items-center justify-between flex-shrink-0 shadow-lg">
        
        {/* Brand & Nav */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-cyan-400 font-black tracking-widest text-sm">
            <Hexagon className="w-5 h-5 fill-cyan-500/20" />
            <span>NEURAL_LOG</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold tracking-wider">
            <Link href="#" className="text-cyan-400 border-b border-cyan-400 pb-0.5">DASHBOARD</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-300 transition">ANALYTICS</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-300 transition">SENSORS</Link>
          </nav>
        </div>

        {/* Status & Version */}
        <div className="flex items-center gap-4 text-xs">
          <div className="hidden sm:flex items-center gap-2 bg-purple-950/40 border border-purple-800/60 px-3 py-1 rounded-md text-purple-300 font-semibold">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
            SYSTEM ONLINE
          </div>
          <div className="text-gray-600 text-[11px]">
            ID: <span className="text-gray-400">AX-909</span> | VSR: <span className="text-gray-400">4.2.0-STABLE</span>
          </div>
        </div>
      </header>

      {/* ================= 2. TOP METRICS CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-shrink-0">
        
        {/* Card 1: Requests Per Second */}
        <div className="bg-[#0c101d] border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-cyan-950/60 border border-cyan-800/50 rounded-lg text-cyan-400">
              <Zap className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-2 py-0.5 rounded">
              +12.4%
            </span>
          </div>
          <div>
            <p className="text-[10px] tracking-wider text-gray-500 uppercase font-semibold">Requests Per Second</p>
            <h3 className="text-2xl font-black text-cyan-300 tracking-tight mt-0.5">
              1,284 <span className="text-xs font-normal text-gray-500">req/s</span>
            </h3>
          </div>
        </div>

        {/* Card 2: Database Health */}
        <div className="bg-[#0c101d] border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-indigo-950/60 border border-indigo-800/50 rounded-lg text-indigo-400">
              <Database className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 bg-gray-800/60 px-2 py-0.5 rounded">
              Stable
            </span>
          </div>
          <div>
            <p className="text-[10px] tracking-wider text-gray-500 uppercase font-semibold">Database Health</p>
            <h3 className="text-2xl font-black text-white tracking-tight mt-0.5">
              99.98 <span className="text-xs font-normal text-gray-500">%</span>
            </h3>
          </div>
        </div>

        {/* Card 3: Memory Utilization */}
        <div className="bg-[#0c101d] border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-blue-950/60 border border-blue-800/50 rounded-lg text-blue-400">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 bg-gray-800/60 px-2 py-0.5 rounded">
              -0.5%
            </span>
          </div>
          <div>
            <p className="text-[10px] tracking-wider text-gray-500 uppercase font-semibold">Memory Utilization</p>
            <h3 className="text-2xl font-black text-white tracking-tight mt-0.5">
              14.2 <span className="text-xs font-normal text-gray-500">GB / 32GB</span>
            </h3>
          </div>
        </div>

      </div>

      {/* ================= 3. TERMINAL (LIVE ACTIVITY STREAM) ================= */}
      <div className="bg-[#0a0e17] border border-gray-800/90 rounded-xl flex-1 flex flex-col overflow-hidden my-2 shadow-inner">
        
        {/* Terminal Toolbar */}
        <div className="h-11 bg-[#0c101d] border-b border-gray-800/80 px-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-cyan-400 font-bold tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              LIVE ACTIVITY STREAM
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-400 text-[11px]">LISTENING ON :8080</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Search filter input */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter logs (e.g. usr_882)..." 
                className="w-48 sm:w-64 pl-8 pr-3 py-1 bg-[#07090f] border border-gray-800 rounded-lg text-xs text-cyan-300 outline-none focus:border-cyan-500 transition placeholder-gray-600"
              />
            </div>

            {/* Play/Pause Stream */}
            <button 
              onClick={() => setIsLive(!isLive)}
              title={isLive ? "Pause Stream" : "Resume Stream"}
              className={`p-1.5 border rounded-lg transition ${isLive ? 'bg-cyan-950/40 border-cyan-800 text-cyan-400' : 'bg-gray-800 border-gray-700 text-gray-400'}`}
            >
              {isLive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            {/* Reset / Refresh */}
            <button 
              onClick={() => setLogs(INITIAL_LOGS)}
              title="Reset Logs"
              className="p-1.5 bg-[#07090f] border border-gray-800 rounded-lg text-gray-400 hover:text-white transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Clear Logs */}
            <button 
              onClick={() => setLogs([])}
              title="Clear Console"
              className="p-1.5 bg-[#07090f] border border-gray-800 rounded-lg text-gray-400 hover:text-red-400 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>

            {/* Export JSON */}
            <button className="flex items-center gap-1.5 px-3 py-1 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded-lg text-xs font-bold transition">
              <Download className="w-3.5 h-3.5" /> Export JSON
            </button>
          </div>
        </div>

        {/* Terminal Logs Container (Auto-scroll) */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5 text-xs font-mono custom-scrollbar">
          {filteredLogs.map((log) => {
            // Định nghĩa màu sắc theo mức độ log
            let typeColor = 'text-cyan-400';
            if (log.type === 'WARN') typeColor = 'text-yellow-400';
            if (log.type === 'ERROR') typeColor = 'text-red-400';
            if (log.type === 'CRITICAL') typeColor = 'text-purple-400 font-bold';

            return (
              <div key={log.id} className="flex items-center gap-4 hover:bg-white/[0.02] px-2 py-0.5 rounded transition">
                <span className="text-gray-600 select-none">[{log.time}]</span>
                <span className={`w-20 font-bold select-none ${typeColor}`}>{log.type}</span>
                <span className="text-gray-300">
                  {`{ "userId" : "${log.userId}", "productId" : "${log.productId}", "action" : "${log.action}" }`}
                </span>
              </div>
            );
          })}
          {/* Con trỏ nhấp nháy terminal */}
          <div className="flex items-center gap-2 pt-1 text-cyan-400">
            <span>&gt;</span>
            <span className="w-2 h-4 bg-cyan-400 animate-pulse"></span>
          </div>
          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Status Footer */}
        <div className="h-7 bg-[#0c101d] border-t border-gray-800/80 px-4 flex items-center justify-between text-[11px] text-gray-500 flex-shrink-0">
          <div className="flex items-center gap-4">
            <span>LINES: <strong className="text-gray-400">{filteredLogs.length}</strong></span>
            <span>BUFFER: <strong className="text-gray-400">12%</strong></span>
            <span>ENCODING: <strong className="text-gray-400">UTF-8</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-gray-400">WEBSOCKET CONNECTED</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-500">127.0.0.1:443</span>
          </div>
        </div>

      </div>

      {/* ================= 4. BOTTOM METRICS BAR ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-shrink-0">
        
        <div className="bg-[#0c101d] border border-gray-800/80 rounded-xl p-3 flex items-center gap-3">
          <div className="p-2 bg-emerald-950/60 border border-emerald-800/50 rounded-lg text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-gray-500 uppercase tracking-wider font-semibold">Firewall Status</p>
            <p className="text-xs font-bold text-white tracking-wide">ACTIVE <span className="text-[10px] text-gray-500 font-normal">v4.1</span></p>
          </div>
        </div>

        <div className="bg-[#0c101d] border border-gray-800/80 rounded-xl p-3 flex items-center gap-3">
          <div className="p-2 bg-cyan-950/60 border border-cyan-800/50 rounded-lg text-cyan-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-gray-500 uppercase tracking-wider font-semibold">Active Threads</p>
            <p className="text-xs font-bold text-white tracking-wide">1,024 <span className="text-[10px] text-gray-500 font-normal">PARALLEL</span></p>
          </div>
        </div>

        <div className="bg-[#0c101d] border border-gray-800/80 rounded-xl p-3 flex items-center gap-3">
          <div className="p-2 bg-blue-950/60 border border-blue-800/50 rounded-lg text-blue-400">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-gray-500 uppercase tracking-wider font-semibold">Open Incidents</p>
            <p className="text-xs font-bold text-white tracking-wide">0 <span className="text-[10px] text-emerald-400 font-normal">CLEAN</span></p>
          </div>
        </div>

        <div className="bg-[#0c101d] border border-gray-800/80 rounded-xl p-3 flex items-center gap-3">
          <div className="p-2 bg-purple-950/60 border border-purple-800/50 rounded-lg text-purple-400">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-gray-500 uppercase tracking-wider font-semibold">Region Affinity</p>
            <p className="text-xs font-bold text-white tracking-wide">US-EAST-1 <span className="text-[10px] text-gray-500 font-normal">AWS</span></p>
          </div>
        </div>

      </div>

      {/* ================= 5. FOOTER COPYRIGHT ================= */}
      <footer className="h-6 flex items-center justify-between text-[10px] text-gray-600 flex-shrink-0 px-1">
        <div>© 2024 NEURAL-LINK OPERATIONS COMMAND. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-4">
          <Link href="#" className="hover:text-gray-400 transition">DOCUMENTATION</Link>
          <Link href="#" className="hover:text-gray-400 transition">SECURITY AUDIT</Link>
          <Link href="#" className="hover:text-gray-400 transition">API GATEWAY</Link>
        </div>
      </footer>

      {/* CSS tùy chỉnh thanh cuộn terminal tối màu */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a0e17;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>

    </div>
  );
}