'use client';

import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, TrendingUp, Sparkles, Users, Activity, 
  Database, Settings, Search, Calendar, Filter, Bell, 
  ArrowUpRight, ArrowDownRight, Download, BarChart2 
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, 
  Tooltip, CartesianGrid, Legend 
} from 'recharts';

// Dữ liệu mẫu cho biểu đồ đường (Line Chart)
const chartData = [
  { date: '01/10', aiUser: 4.2, normalUser: 2.1 },
  { date: '05/10', aiUser: 4.8, normalUser: 2.3 },
  { date: '10/10', aiUser: 4.9, normalUser: 2.2 },
  { date: '15/10', aiUser: 4.6, normalUser: 2.4 },
  { date: '20/10', aiUser: 5.2, normalUser: 2.3 },
  { date: '25/10', aiUser: 6.1, normalUser: 2.6 },
  { date: '30/10', aiUser: 5.8, normalUser: 2.5 },
];

interface TopProduct {
  id: number;
  name: string;
  category: string;
  revenue: string;
  growth: string;
  conversion: string;
  image: string;
}

const TOP_PRODUCTS: TopProduct[] = [
  {
    id: 1,
    name: 'Ultra-Comfort Sneakers',
    category: 'Thời trang',
    revenue: '1,240',
    growth: '+24%',
    conversion: '8.2%',
    image: 'https://placehold.co/100x100/1e293b/94a3b8?text=Shoes',
  },
  {
    id: 2,
    name: 'Smart Noise-Canceling Buds',
    category: 'Điện tử',
    revenue: '980',
    growth: '+18%',
    conversion: '7.5%',
    image: 'https://placehold.co/100x100/1e293b/94a3b8?text=Buds',
  },
  {
    id: 3,
    name: 'Minimalist Ceramic Vase',
    category: 'Gia dụng',
    revenue: '450',
    growth: '+12%',
    conversion: '5.1%',
    image: 'https://placehold.co/100x100/1e293b/94a3b8?text=Vase',
  },
  {
    id: 4,
    name: 'Organic Hydrating Serum',
    category: 'Làm đẹp',
    revenue: '820',
    growth: '+31%',
    conversion: '9.4%',
    image: 'https://placehold.co/100x100/1e293b/94a3b8?text=Serum',
  },
  {
    id: 5,
    name: 'Premium Leather Wallet',
    category: 'Phụ kiện',
    revenue: '670',
    growth: '+15%',
    conversion: '6.8%',
    image: 'https://placehold.co/100x100/1e293b/94a3b8?text=Wallet',
  },
];

export default function AuraAnalyticsPage() {
  return (
    <div className="h-screen w-full overflow-hidden bg-[#0b0f19] font-sans text-gray-200 flex">
      
      {/* ================= LEFT SIDEBAR (Dark Mode) ================= */}
      <aside className="w-64 bg-[#0f1523] border-r border-gray-800/80 flex flex-col justify-between flex-shrink-0 h-full select-none">
        <div>
          {/* Logo Brand */}
          <div className="h-16 flex items-center px-6 gap-2.5 border-b border-gray-800/60">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-black text-base text-white tracking-tight">Aura Analytics</span>
          </div>

          {/* Navigation Menu */}
          <div className="p-4 space-y-6">
            
            {/* Nhóm BẢNG ĐIỀU KHIỂN */}
            <div>
              <p className="px-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">BẢNG ĐIỀU KHIỂN</p>
              <nav className="space-y-1">
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 shadow-sm">
                  <LayoutDashboard className="w-4 h-4 text-indigo-400" /> Tổng quan AI
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
                  <TrendingUp className="w-4 h-4" /> Hiệu suất chuyển đổi
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
                  <Sparkles className="w-4 h-4" /> Đề xuất sản phẩm
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
                  <Users className="w-4 h-4" /> Phân khúc khách hàng
                </Link>
              </nav>
            </div>

            {/* Nhóm HỆ THỐNG */}
            <div>
              <p className="px-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">HỆ THỐNG</p>
              <nav className="space-y-1">
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
                  <Activity className="w-4 h-4" /> Model Health
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
                  <Database className="w-4 h-4" /> Nguồn dữ liệu
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition">
                  <Settings className="w-4 h-4" /> Cấu hình thuật toán
                </Link>
              </nav>
            </div>

          </div>
        </div>

        {/* Sidebar Footer (User Profile) */}
        <div className="p-4 border-t border-gray-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-800 overflow-hidden flex-shrink-0 relative">
              <img src="https://placehold.co/100x100/1e293b/94a3b8?text=MT" alt="Minh Trần" className="w-full h-full object-cover" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0f1523] rounded-full"></span>
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-bold text-gray-200 truncate">Minh Trần</h4>
              <p className="text-[11px] text-gray-500 truncate">Ecom Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ================= RIGHT MAIN CONTENT AREA ================= */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="h-16 bg-[#0f1523] border-b border-gray-800/80 flex items-center justify-between px-6 flex-shrink-0">
          <div className="relative w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Tìm kiếm chiến dịch, sản phẩm..." 
              className="w-full pl-10 pr-4 py-2 bg-[#161d2d] border border-gray-800 rounded-xl text-xs text-gray-200 outline-none focus:border-indigo-500 transition placeholder-gray-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3.5 py-2 bg-[#161d2d] border border-gray-800 rounded-xl text-xs font-semibold text-gray-300 hover:bg-gray-800/50 transition">
              <Calendar className="w-3.5 h-3.5 text-gray-400" /> 30 ngày qua
            </button>
            <button className="flex items-center gap-2 px-3.5 py-2 bg-[#161d2d] border border-gray-800 rounded-xl text-xs font-semibold text-gray-300 hover:bg-gray-800/50 transition">
              <Filter className="w-3.5 h-3.5 text-gray-400" /> Lọc dữ liệu
            </button>
            <button className="p-2.5 bg-[#161d2d] border border-gray-800 rounded-xl text-gray-300 hover:bg-gray-800/50 transition">
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Scrollable Dashboard Workspace (Full màn hình w-full p-6) */}
        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          
          {/* Page Title & Action */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight mb-1">Phân tích Hiệu suất AI</h1>
              <p className="text-xs text-gray-400">Theo dõi tác động trực tiếp của các thuật toán gợi ý lên doanh thu thương mại điện tử.</p>
            </div>
            
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-xl text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition">
              <Sparkles className="w-4 h-4" /> Tối ưu hóa Model
            </button>
          </div>

          {/* ================= 1. KPI CARDS (Phía trên) ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1 */}
            <div className="bg-[#131929] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <BarChart2 className="w-5 h-5" />
                </div>
                <span className="flex items-center gap-0.5 text-xs font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">
                  <ArrowDownRight className="w-3 h-3" /> -12.5%
                </span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Doanh thu từ AI</p>
                <h3 className="text-xl font-black text-white">42,500,000 đ</h3>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#131929] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="flex items-center gap-0.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <ArrowUpRight className="w-3 h-3" /> +2.1%
                </span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Tỷ lệ nhấp (CTR) AI</p>
                <h3 className="text-xl font-black text-white">8.42%</h3>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#131929] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="flex items-center gap-0.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <ArrowUpRight className="w-3 h-3" /> +5.4%
                </span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">AOV (AI Suggestion)</p>
                <h3 className="text-xl font-black text-white">1,250,000 đ</h3>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#131929] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <Users className="w-5 h-5" />
                </div>
                <span className="flex items-center gap-0.5 text-xs font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">
                  <ArrowDownRight className="w-3 h-3" /> -4.2%
                </span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Đơn hàng bị bỏ lỡ</p>
                <h3 className="text-xl font-black text-white">12</h3>
              </div>
            </div>

          </div>

          {/* ================= 2. BIỂU ĐỒ TRỌNG TÂM & DONUT CHART ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Biểu đồ đường (Line Chart) - Chiếm tỷ lệ lớn (2 cột) */}
            <div className="lg:col-span-2 bg-[#131929] border border-gray-800/80 rounded-2xl p-6 shadow-sm flex flex-col">
              <div className="mb-4">
                <h3 className="text-base font-bold text-white mb-1">Tỷ lệ chuyển đổi: Người dùng AI vs Non-AI</h3>
                <p className="text-xs text-gray-400">So sánh tỷ lệ hoàn tất đơn hàng trong chu kỳ 30 ngày.</p>
              </div>

              {/* Recharts Line Chart */}
              <div className="w-full h-72 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="date" stroke="#64748b" textAnchor="end" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 10]} ticks={[2, 4, 6, 8, 10]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f1523', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      align="right" 
                      wrapperStyle={{ fontSize: '12px', paddingBottom: '10px' }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="aiUser" 
                      name="Người dùng AI" 
                      stroke="#818cf8" 
                      strokeWidth={3} 
                      dot={{ r: 4, fill: '#818cf8' }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="normalUser" 
                      name="Người dùng Thường" 
                      stroke="#2dd4bf" 
                      strokeWidth={2} 
                      dot={{ r: 3, fill: '#2dd4bf' }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Donut Chart Box (Danh mục được đề xuất nhiều nhất) */}
            <div className="bg-[#131929] border border-gray-800/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-white mb-1">Danh mục được đề xuất nhiều nhất</h3>
                <p className="text-xs text-gray-400">Phân bổ hiệu quả theo ngành hàng.</p>
              </div>

              {/* Custom Donut Visual Mockup */}
              <div className="flex items-center justify-center py-4 relative">
                <div className="w-40 h-40 rounded-full border-[16px] border-indigo-600 border-t-teal-400 border-r-orange-500 border-b-purple-500 relative flex items-center justify-center shadow-inner">
                  <div className="text-center">
                    <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Tổng</span>
                    <span className="text-lg font-black text-white">100%</span>
                  </div>
                </div>
              </div>

              {/* Legend Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-800/60 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-gray-300"><span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span> Thời trang</span>
                  <span className="font-bold text-white">45%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-gray-300"><span className="w-2.5 h-2.5 rounded-full bg-teal-400"></span> Điện tử</span>
                  <span className="font-bold text-white">30%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-gray-300"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> Gia dụng</span>
                  <span className="font-bold text-white">15%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-gray-300"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Làm đẹp</span>
                  <span className="font-bold text-white">10%</span>
                </div>
              </div>

            </div>

          </div>

          {/* ================= 3. BẢNG TOP SẢN PHẨM (Phía dưới) ================= */}
          <div className="bg-[#131929] border border-gray-800/80 rounded-2xl p-6 shadow-sm flex flex-col mb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h3 className="text-base font-bold text-white mb-1">Sản phẩm hiệu quả nhất nhờ AI</h3>
                <p className="text-xs text-gray-400">Chi tiết các sản phẩm có tỷ lệ chuyển đổi cao nhất từ luồng đề xuất.</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1b2336] border border-gray-700/80 hover:bg-gray-800 rounded-xl text-xs font-semibold text-gray-200 transition shadow-sm">
                <Download className="w-3.5 h-3.5 text-gray-400" /> Xuất báo cáo (.CSV)
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-800 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    <th className="py-3 px-4">Tên sản phẩm</th>
                    <th className="py-3 px-4">Danh mục</th>
                    <th className="py-3 px-4">Doanh số (VNĐ)</th>
                    <th className="py-3 px-4">Tăng trưởng (Lift)</th>
                    <th className="py-3 px-4">Tỷ lệ chuyển đổi</th>
                    <th className="py-3 px-4 text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60 text-sm">
                  {TOP_PRODUCTS.map((prod) => (
                    <tr key={prod.id} className="hover:bg-gray-800/30 transition-colors">
                      
                      {/* Tên sản phẩm */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 overflow-hidden flex-shrink-0 flex items-center justify-center">
                            <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                          </div>
                          <span className="font-bold text-gray-200 text-sm">{prod.name}</span>
                        </div>
                      </td>

                      {/* Danh mục */}
                      <td className="py-3.5 px-4">
                        <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                          {prod.category}
                        </span>
                      </td>

                      {/* Doanh số */}
                      <td className="py-3.5 px-4 font-bold text-white">
                        {prod.revenue}
                      </td>

                      {/* Tăng trưởng */}
                      <td className="py-3.5 px-4 font-bold text-emerald-400">
                        {prod.growth}
                      </td>

                      {/* Tỷ lệ chuyển đổi */}
                      <td className="py-3.5 px-4 font-bold text-gray-200">
                        {prod.conversion}
                      </td>

                      {/* Hành động */}
                      <td className="py-3.5 px-4 text-right">
                        <button className="p-2 bg-[#1b2336] hover:bg-indigo-600 rounded-xl text-gray-400 hover:text-white transition inline-flex items-center justify-center">
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </main>
        
        {/* Footer Minimal */}
        <footer className="h-12 bg-[#0f1523] border-t border-gray-800/80 px-6 flex items-center justify-between text-xs text-gray-500 flex-shrink-0">
          <div>© 2024 Aura Analytics AI Engine. Tất cả quyền được bảo lưu.</div>
          <div className="flex gap-6 font-medium">
            <Link href="#" className="hover:text-gray-300 transition">Điều khoản dịch vụ</Link>
            <Link href="#" className="hover:text-gray-300 transition">Chính sách bảo mật</Link>
          </div>
        </footer>

      </div>

    </div>
  );
}