'use client';

import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Cpu, Database, Server, History, Settings, 
  Search, Bell, Rocket, Sparkles, Terminal, ChevronRight 
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, 
  Tooltip, CartesianGrid, Legend 
} from 'recharts';

// Dữ liệu mẫu cho biểu đồ Loss & Accuracy theo Epoch
const epochChartData = [
  { epoch: '10', accuracy: 0.65, loss: 0.45 },
  { epoch: '20', accuracy: 0.72, loss: 0.38 },
  { epoch: '30', accuracy: 0.81, loss: 0.32 },
  { epoch: '40', accuracy: 0.89, loss: 0.29 },
  { epoch: '45', accuracy: 0.91, loss: 0.28 },
];

interface ModelVersion {
  id: string;
  accuracy: string;
  status: 'Production' | 'Archived' | 'Failed';
  author: string;
}

const MODEL_VERSIONS: ModelVersion[] = [
  { id: 'v2.4.1', accuracy: '98.2%', status: 'Production', author: 'Lê Minh' },
  { id: 'v2.4.0', accuracy: '97.8%', status: 'Archived', author: 'Trần Hòa' },
  { id: 'v2.3.9', accuracy: '96.5%', status: 'Failed', author: 'Nguyễn Nam' },
  { id: 'v2.3.8', accuracy: '94.2%', status: 'Archived', author: 'Lê Minh' },
  { id: 'v2.3.7', accuracy: '96.1%', status: 'Archived', author: 'Phạm Bình' },
];

export default function MLOpsDashboardPage() {
  return (
    <div className="h-screen w-full overflow-hidden bg-[#0a0c14] font-sans text-gray-200 flex">
      
      {/* ================= LEFT SIDEBAR (Dark Mode) ================= */}
      <aside className="w-64 bg-[#0e111a] border-r border-gray-800/80 flex flex-col justify-between flex-shrink-0 h-full select-none">
        <div>
          {/* Logo Brand */}
          <div className="h-16 flex items-center px-6 gap-2.5 border-b border-gray-800/60">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="font-black text-base text-white tracking-tight">MLOps Alpha</span>
          </div>

          {/* Navigation Menu */}
          <div className="p-4 space-y-1">
            <Link href="#" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 shadow-sm shadow-indigo-500/25">
              <LayoutDashboard className="w-4 h-4" /> Bảng điều khiển
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
              <Cpu className="w-4 h-4" /> Mô hình huấn luyện
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
              <Database className="w-4 h-4" /> Bộ dữ liệu
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
              <Server className="w-4 h-4" /> Hạ tầng GPU
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
              <History className="w-4 h-4" /> Lịch sử thử nghiệm
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
              <Settings className="w-4 h-4" /> Cài đặt hệ thống
            </Link>
          </div>
        </div>

        {/* Sidebar Footer (User Profile) */}
        <div className="p-4 border-t border-gray-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-800 overflow-hidden flex-shrink-0 relative">
              <img src="https://placehold.co/100x100/1e293b/94a3b8?text=LM" alt="Lê Minh" className="w-full h-full object-cover" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0e111a] rounded-full"></span>
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-bold text-gray-200 truncate">Lê Minh</h4>
              <p className="text-[11px] text-gray-500 truncate">Lead ML Engineer</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ================= RIGHT MAIN CONTENT AREA ================= */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="h-16 bg-[#0e111a] border-b border-gray-800/80 flex items-center justify-between px-8 flex-shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Tìm kiếm dự án, mô hình hoặc logs..." 
              className="w-full pl-10 pr-4 py-2 bg-[#141824] border border-gray-800 rounded-xl text-xs text-gray-200 outline-none focus:border-indigo-500 transition placeholder-gray-500"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 bg-[#141824] border border-gray-800 rounded-xl text-gray-300 hover:bg-gray-800/50 transition relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500"></span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold text-white shadow-lg shadow-indigo-600/20 transition">
              <Rocket className="w-4 h-4" /> Triển khai vào Sản xuất
            </button>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
          
          {/* Title Header */}
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight mb-1">
              Giám sát huấn luyện: <span className="text-indigo-400 font-mono">ResNet-50_v2</span>
            </h1>
            <p className="text-xs text-gray-400">Trạng thái: Đang tối ưu hóa siêu tham số (Hyperparameter Tuning)</p>
          </div>

          {/* ================= 1. TOP CONFIGURATION CARDS ================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            <div className="bg-[#121622] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <div className="p-2 w-fit rounded-xl bg-indigo-500/10 text-indigo-400 mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Phiên bản hiện tại</p>
                <h3 className="text-xl font-black text-white font-mono">v2.4.1-alpha</h3>
              </div>
            </div>

            <div className="bg-[#121622] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm relative">
              <span className="absolute top-4 right-4 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                ↑ 12% so với hôm qua
              </span>
              <div className="p-2 w-fit rounded-xl bg-indigo-500/10 text-indigo-400 mb-4">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Dữ liệu đã xử lý</p>
                <h3 className="text-xl font-black text-white font-mono">8.42 TB</h3>
              </div>
            </div>

            <div className="bg-[#121622] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm relative">
              <span className="absolute top-4 right-4 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                ↑ Vượt mục tiêu 0.5%
              </span>
              <div className="p-2 w-fit rounded-xl bg-indigo-500/10 text-indigo-400 mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Độ chính xác (Val)</p>
                <h3 className="text-xl font-black text-white font-mono">98.24%</h3>
              </div>
            </div>

          </div>

          {/* ================= 2. MIDDLE SECTION: CHART & METRICS ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            
            {/* Biểu đồ Loss/Accuracy (Chiếm 2 cột) */}
            <div className="lg:col-span-2 bg-[#121622] border border-gray-800/80 rounded-2xl p-6 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Hiệu suất huấn luyện</h3>
                  <p className="text-xs text-gray-400">Biểu đồ so sánh Loss và Accuracy theo từng Epoch</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold bg-indigo-600 text-white px-2.5 py-1 rounded-full">Real-time</span>
                  <span className="text-[10px] font-medium bg-gray-800 text-gray-300 px-2.5 py-1 rounded-full">Last 50 Epochs</span>
                </div>
              </div>

              {/* Legend trực quan */}
              <div className="flex items-center gap-6 text-xs font-semibold mb-2">
                <span className="flex items-center gap-1.5 text-indigo-400"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span> Accuracy</span>
                <span className="flex items-center gap-1.5 text-red-400"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Loss</span>
              </div>

              {/* Recharts Line Chart */}
              <div className="w-full h-56 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={epochChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="epoch" stroke="#64748b" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 1]} ticks={[0, 0.25, 0.5, 0.75, 1]} />
                    <Tooltip contentStyle={{ backgroundColor: '#0e111a', borderColor: '#334155', borderRadius: '10px', fontSize: '11px' }} />
                    <Line type="monotone" dataKey="accuracy" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1' }} />
                    <Line type="monotone" dataKey="loss" stroke="#ef4444" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Cột phải: Tiến trình Epoch & Tài nguyên GPU */}
            <div className="flex flex-col gap-5">
              
              {/* Tiến trình Epoch */}
              <div className="bg-[#121622] border border-gray-800/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-end mb-3">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Tiến trình Epoch</p>
                    <h3 className="text-2xl font-black text-white font-mono">45 <span className="text-sm font-normal text-gray-500">/ 100</span></h3>
                  </div>
                  <span className="text-xs font-bold text-indigo-400 font-mono">45%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: '45%' }}></div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-800/60 text-xs">
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase font-bold">Thời gian còn lại</span>
                    <span className="font-mono font-bold text-gray-200">02:45:12</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase font-bold">Batch Size</span>
                    <span className="font-mono font-bold text-gray-200">1024</span>
                  </div>
                </div>
              </div>

              {/* Sử dụng Tài nguyên */}
              <div className="bg-[#121622] border border-gray-800/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">Sử dụng Tài nguyên</h4>
                
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-400">🖥️ GPU: Tesla V100</span>
                      <span className="font-mono font-bold text-white">88%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-400">💾 VRAM</span>
                      <span className="font-mono font-bold text-white">14.2 / 16 GB</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* ================= 3. LOWER SECTION: RUNTIME LOGS & VERSION HISTORY ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pb-12">
            
            {/* Python Runtime Logs */}
            <div className="bg-[#121622] border border-gray-800/80 rounded-2xl p-6 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
                <Terminal className="w-4 h-4 text-indigo-400" /> Python Runtime Logs
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse ml-auto"></span>
              </div>

              <div className="bg-[#080a10] border border-gray-800/80 rounded-xl p-4 font-mono text-xs space-y-2 h-52 overflow-y-auto text-gray-300">
                <p><span className="text-gray-500">14:20:01</span> <span className="text-indigo-400">[INFO]</span> Bắt đầu Epoch 45/100...</p>
                <p><span className="text-gray-500">14:20:15</span> <span className="text-yellow-400">[DEBUG]</span> Đang tối ưu hóa gradient cho batch 407/1024.</p>
                <p><span className="text-gray-500">14:20:30</span> <span className="text-emerald-400">[SUCCESS]</span> Đã lưu checkpoint tại validation_loss: 0.281.</p>
                <p><span className="text-gray-500">14:21:05</span> <span className="text-indigo-400">[INFO]</span> Độ chính xác hiện tại: 96.2% (+0.2%).</p>
                <p><span className="text-gray-500">14:21:10</span> <span className="text-orange-400">[WARNING]</span> Tốc độ học (Learning Rate) tự động giảm xuống 0.0001.</p>
                <p><span className="text-gray-500">14:21:20</span> <span className="text-yellow-400">[DEBUG]</span> Kết nối Redis ổn định. Đang đẩy chỉ số lên Prometheus.</p>
                <div className="flex items-center gap-1.5 text-indigo-400 pt-1">
                  <span>&gt;</span>
                  <span className="w-2 h-3.5 bg-indigo-500 animate-pulse"></span>
                </div>
              </div>
            </div>

            {/* Lịch sử phiên bản (Version History) */}
            <div className="bg-[#121622] border border-gray-800/80 rounded-2xl p-6 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-0.5">Lịch sử phiên bản</h3>
                  <p className="text-xs text-gray-400">Danh sách các mô hình đã được kiểm định</p>
                </div>
                <button className="px-3.5 py-1.5 bg-[#1b2230] border border-gray-700/80 hover:bg-gray-800 rounded-xl text-xs font-semibold text-gray-200 transition">
                  Xem tất cả
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-800 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      <th className="py-2.5 px-3">ID</th>
                      <th className="py-2.5 px-3">Accuracy</th>
                      <th className="py-2.5 px-3">Trạng thái</th>
                      <th className="py-2.5 px-3">Tác giả</th>
                      <th className="py-2.5 px-3 text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/60 text-xs font-mono">
                    {MODEL_VERSIONS.map((ver, idx) => (
                      <tr key={idx} className="hover:bg-gray-800/30 transition-colors">
                        <td className="py-3 px-3 font-bold text-white">{ver.id}</td>
                        <td className="py-3 px-3 text-gray-300">{ver.accuracy}</td>
                        <td className="py-3 px-3">
                          {ver.status === 'Production' && (
                            <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-sans text-[11px] font-semibold">Production</span>
                          )}
                          {ver.status === 'Archived' && (
                            <span className="px-2.5 py-0.5 bg-gray-800 text-gray-400 rounded-full font-sans text-[11px] font-medium">Archived</span>
                          )}
                          {ver.status === 'Failed' && (
                            <span className="px-2.5 py-0.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full font-sans text-[11px] font-semibold">Failed</span>
                          )}
                        </td>
                        <td className="py-3 px-3 font-sans text-gray-300">{ver.author}</td>
                        <td className="py-3 px-3 text-right text-gray-400 hover:text-white cursor-pointer">
                          <ChevronRight className="w-4 h-4 ml-auto" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

        </main>

        {/* Footer Minimal */}
        <footer className="h-12 bg-[#0e111a] border-t border-gray-800/80 px-8 flex items-center justify-between text-xs text-gray-500 flex-shrink-0">
          <div>© 2024 AlphaML Intelligence Inc. Hệ thống đang chạy ổn định.</div>
          <div className="flex gap-6 font-medium">
            <Link href="#" className="hover:text-gray-300 transition">Tài liệu API</Link>
            <Link href="#" className="hover:text-gray-300 transition">Trợ giúp</Link>
            <Link href="#" className="hover:text-gray-300 transition">Báo cáo lỗi</Link>
          </div>
        </footer>

      </div>

    </div>
  );
}