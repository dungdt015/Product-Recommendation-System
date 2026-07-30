'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Package, Zap, Users, Bell, 
  Settings, HelpCircle, Search, Plus, Trash2, 
  Save, Send, ChevronLeft, ChevronRight, X 
} from 'lucide-react';

interface FlashSaleItem {
  id: number;
  name: string;
  sku: string;
  originalPrice: number;
  flashPrice: number;
  quantity: number;
  image: string;
}

const INITIAL_ITEMS: FlashSaleItem[] = [
  {
    id: 1,
    name: 'Tai nghe Không dây Sony WH-1000XM5',
    sku: 'SNY-XM5-BLK',
    originalPrice: 8500000,
    flashPrice: 6200000,
    quantity: 50,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Sony',
  },
  {
    id: 2,
    name: 'Bàn phím Cơ Keychron Q1 Pro',
    sku: 'KCR-Q1P-WHT',
    originalPrice: 4200000,
    flashPrice: 3500000,
    quantity: 25,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Keychron',
  },
  {
    id: 3,
    name: 'Chuột Gaming Logitech G Pro X Superlight',
    sku: 'LOG-GPX-RED',
    originalPrice: 3100000,
    flashPrice: 2450000,
    quantity: 100,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Logitech',
  },
  {
    id: 4,
    name: 'Màn hình Dell UltraSharp U2723QE',
    sku: 'DEL-U2723-4K',
    originalPrice: 15500000,
    flashPrice: 13900000,
    quantity: 15,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Dell',
  },
  {
    id: 5,
    name: 'Đế sạc MagSafe 3-in-1 Belkin',
    sku: 'BLK-MS-3IN1',
    originalPrice: 2800000,
    flashPrice: 1990000,
    quantity: 40,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Belkin',
  },
];

export default function CreateFlashSalePage() {
  const [campaignName, setCampaignName] = useState('Siêu Sale Công Nghệ Tháng 5');
  const [startDate, setStartDate] = useState('2024-06-15');
  const [startTime, setStartTime] = useState('09:00');
  const [endDate, setEndDate] = useState('2024-06-16');
  const [endTime, setEndTime] = useState('23:59');

  const [items, setItems] = useState<FlashSaleItem[]>(INITIAL_ITEMS);

  // Xử lý thay đổi giá Flash Sale
  const handlePriceChange = (id: number, value: string) => {
    const newPrice = Number(value) || 0;
    setItems(items.map(item => item.id === id ? { ...item, flashPrice: newPrice } : item));
  };

  // Xử lý thay đổi số lượng
  const handleQuantityChange = (id: number, value: string) => {
    const newQty = Number(value) || 0;
    setItems(items.map(item => item.id === id ? { ...item, quantity: newQty } : item));
  };

  // Xóa sản phẩm khỏi danh sách Flash Sale
  const handleRemoveItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Tính mức giảm giá (%)
  const calculateDiscount = (orig: number, flash: number) => {
    if (orig <= 0) return '0%';
    const discount = ((orig - flash) / orig) * 100;
    return `-${Math.round(discount)}%`;
  };

  // Tính trung bình giảm giá của toàn bộ chiến dịch
  const averageDiscount = items.length > 0
    ? Math.round(items.reduce((acc, item) => {
        const disc = ((item.originalPrice - item.flashPrice) / item.originalPrice) * 100;
        return acc + (disc > 0 ? disc : 0);
      }, 0) / items.length)
    : 0;

  return (
    <div className="h-screen w-full overflow-hidden bg-gray-50 font-sans text-gray-800 flex">
      
      {/* ================= LEFT SIDEBAR (Cố định) ================= */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between flex-shrink-0 h-full select-none">
        
        <div>
          {/* Logo Brand */}
          <div className="h-16 flex items-center px-6 gap-2 border-b border-gray-100">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white shadow-sm">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-base text-gray-900 tracking-tight">E-Flash Admin</span>
          </div>

          {/* Navigation Menu */}
          <div className="p-4 space-y-6">
            
            {/* Nhóm CHÍNH */}
            <div>
              <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">CHÍNH</p>
              <nav className="space-y-1">
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <LayoutDashboard className="w-4 h-4" /> Bảng điều khiển
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <Package className="w-4 h-4" /> Sản phẩm
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-sky-600 bg-sky-50 shadow-sm">
                  <Zap className="w-4 h-4" /> Chiến dịch Flash Sale
                </Link>
              </nav>
            </div>

            {/* Nhóm KHÁCH HÀNG */}
            <div>
              <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">KHÁCH HÀNG</p>
              <nav className="space-y-1">
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <Users className="w-4 h-4" /> Người dùng
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <Bell className="w-4 h-4" /> Thông báo
                </Link>
              </nav>
            </div>

            {/* Nhóm HỆ THỐNG */}
            <div>
              <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">HỆ THỐNG</p>
              <nav className="space-y-1">
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <Settings className="w-4 h-4" /> Cài đặt
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <HelpCircle className="w-4 h-4" /> Trung tâm hỗ trợ
                </Link>
              </nav>
            </div>

          </div>
        </div>

        {/* Sidebar Footer (User Profile) */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 relative">
              <img src="https://placehold.co/100x100/e2e8f0/64748b?text=THN" alt="Trần Hoàng Nam" className="w-full h-full object-cover" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-bold text-gray-900 truncate">Trần Hoàng Nam</h4>
              <p className="text-[11px] text-gray-500 truncate">Quản trị viên cao cấp</p>
            </div>
          </div>
        </div>

      </aside>

      {/* ================= RIGHT MAIN CONTENT AREA ================= */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 flex-shrink-0">
          <div className="text-sm text-gray-500 font-medium">
            Chiến dịch <span className="mx-1.5 text-gray-300">/</span> <span className="text-gray-900 font-semibold">Tạo Flash Sale mới</span>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-semibold text-gray-700 transition shadow-sm">
              <Save className="w-4 h-4 text-gray-500" /> Lưu bản nháp
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded-xl text-sm font-semibold text-white transition shadow-sm shadow-sky-200">
              <Send className="w-4 h-4" /> Xuất bản chiến dịch
            </button>
          </div>
        </header>

        {/* Scrollable Form Workspace (max-w-6xl mx-auto) */}
        <main className="flex-1 overflow-y-auto p-8 flex flex-col">
          <div className="max-w-6xl w-full mx-auto flex flex-col gap-6 pb-12">
            
            {/* ================= SECTION 1: THÔNG TIN CƠ BẢN ================= */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sky-600 font-bold text-base mb-1">
                <Zap className="w-5 h-5 fill-current" /> Thông tin cơ bản
              </div>
              <p className="text-xs text-gray-500 mb-6">Thiết lập tên và thời gian diễn ra chiến dịch Flash Sale của bạn.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Tên chiến dịch (chiếm 2 cột) */}
                <div className="md:col-span-3 flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Tên chiến dịch</label>
                  <input 
                    type="text" 
                    value={campaignName}
                    onChange={(e) => setCampaignName(e.target.value)}
                    placeholder="Nhập tên chiến dịch..." 
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition"
                  />
                </div>

                {/* Ngày bắt đầu */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Ngày bắt đầu</label>
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition text-gray-700"
                  />
                </div>

                {/* Giờ bắt đầu */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Giờ bắt đầu</label>
                  <input 
                    type="time" 
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition text-gray-700"
                  />
                </div>

                {/* Khoảng trống cân đối lưới */}
                <div className="hidden md:block"></div>

                {/* Ngày kết thúc */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Ngày kết thúc</label>
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition text-gray-700"
                  />
                </div>

                {/* Giờ kết thúc */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Giờ kết thúc</label>
                  <input 
                    type="time" 
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition text-gray-700"
                  />
                </div>
              </div>
            </div>

            {/* ================= SECTION 2: DANH SÁCH SẢN PHẨM THAM GIA ================= */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sky-600 font-bold text-base mb-1">
                    <Package className="w-5 h-5" /> Danh sách sản phẩm tham gia
                  </div>
                  <p className="text-xs text-gray-500">Thiết lập giá giảm và giới hạn số lượng cho từng sản phẩm.</p>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Tìm kiếm theo tên hoặc SKU..." 
                      className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:border-sky-500 transition"
                    />
                  </div>
                  <button className="flex items-center gap-1.5 px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded-xl text-xs font-semibold text-white transition flex-shrink-0 shadow-sm">
                    <Plus className="w-4 h-4" /> Thêm hàng loạt
                  </button>
                </div>
              </div>

              {/* Data Table */}
              <div className="border border-gray-200 rounded-xl overflow-hidden mb-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      <th className="py-3.5 px-6">Sản phẩm</th>
                      <th className="py-3.5 px-4">Giá gốc</th>
                      <th className="py-3.5 px-4">Giá Flash Sale (VNĐ)</th>
                      <th className="py-3.5 px-4">Số lượng mở bán</th>
                      <th className="py-3.5 px-4">Mức giảm</th>
                      <th className="py-3.5 px-6 text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {items.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                        
                        {/* Sản phẩm */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <h5 className="font-bold text-gray-900 text-sm leading-tight">{item.name}</h5>
                              <p className="text-xs text-gray-400 mt-0.5">SKU: {item.sku}</p>
                            </div>
                          </div>
                        </td>

                        {/* Giá gốc */}
                        <td className="py-4 px-4 text-xs font-medium text-gray-500 line-through">
                          {item.originalPrice.toLocaleString('vi-VN')} đ
                        </td>

                        {/* Giá Flash Sale (Input) */}
                        <td className="py-4 px-4">
                          <input 
                            type="number" 
                            value={item.flashPrice}
                            onChange={(e) => handlePriceChange(item.id, e.target.value)}
                            className="w-36 bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-bold text-gray-900 outline-none focus:border-sky-500 transition shadow-xs"
                          />
                        </td>

                        {/* Số lượng mở bán (Input) */}
                        <td className="py-4 px-4">
                          <input 
                            type="number" 
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                            className="w-20 bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-bold text-gray-900 outline-none focus:border-sky-500 transition shadow-xs text-center"
                          />
                        </td>

                        {/* Mức giảm */}
                        <td className="py-4 px-4 font-bold text-emerald-600 text-xs">
                          {calculateDiscount(item.originalPrice, item.flashPrice)}
                        </td>

                        {/* Thao tác (Xóa) */}
                        <td className="py-4 px-6 text-center">
                          <button 
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Phân trang bảng */}
              <div className="flex justify-between items-center text-xs text-gray-500 px-2">
                <span>Đang hiển thị <span className="font-bold text-gray-700">{items.length}</span> sản phẩm được chọn</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 font-medium">Trước</span>
                  <button className="w-7 h-7 bg-sky-500 text-white rounded-lg font-bold text-xs shadow-xs">1</button>
                  <span className="text-gray-400 font-medium">Tiếp</span>
                </div>
              </div>

            </div>

            {/* ================= SECTION 3: TỔNG KẾT & SUBMIT ================= */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              
              {/* Thống kê nhanh */}
              <div className="grid grid-cols-3 gap-8 w-full md:w-auto">
                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Tổng sản phẩm</p>
                  <p className="text-lg font-black text-gray-900">{String(items.length).padStart(2, '0')}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Trung bình giảm giá</p>
                  <p className="text-lg font-black text-sky-600">{averageDiscount}%</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Dự kiến tiếp cận</p>
                  <p className="text-lg font-black text-sky-500">~250,000 khách</p>
                </div>
              </div>

              {/* Nút hành động cuối trang */}
              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                <button className="px-6 py-3 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-semibold text-gray-700 transition shadow-sm">
                  Hủy bỏ
                </button>
                <button className="px-6 py-3 bg-sky-500 hover:bg-sky-600 rounded-xl text-sm font-semibold text-white transition shadow-md shadow-sky-200">
                  Xuất bản chiến dịch ngay
                </button>
              </div>

            </div>

          </div>
        </main>
      </div>

    </div>
  );
}