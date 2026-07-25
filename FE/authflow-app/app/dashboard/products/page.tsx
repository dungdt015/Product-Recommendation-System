'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, TrendingUp, 
  Warehouse, Settings, LogOut, Search, Filter, Plus, Download, 
  ChevronLeft, ChevronRight, MoreVertical 
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  idTag: string;
  sku: string;
  category: string;
  price: string;
  stock: number;
  status: boolean;
  image: string;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max 256GB',
    idTag: '#1',
    sku: 'IP15-PM-256-BLK',
    category: 'Điện thoại',
    price: '32.990.000 đ',
    stock: 45,
    status: true,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=iPhone',
  },
  {
    id: 2,
    name: 'MacBook Air M2 13-inch',
    idTag: '#2',
    sku: 'MBA-M2-8-256-SLV',
    category: 'Laptop',
    price: '26.490.000 đ',
    stock: 12,
    status: true,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=MacBook',
  },
  {
    id: 3,
    name: 'AirPods Pro Gen 2 MagSafe',
    idTag: '#3',
    sku: 'APP-G2-MSG',
    category: 'Phụ kiện',
    price: '5.990.000 đ',
    stock: 0, // Hết hàng
    status: false,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=AirPods',
  },
  {
    id: 4,
    name: 'Apple Watch Series 9 GPS',
    idTag: '#4',
    sku: 'AW-S9-45-ALU',
    category: 'Đồng hồ',
    price: '11.290.000 đ',
    stock: 28,
    status: true,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Watch',
  },
  {
    id: 5,
    name: 'iPad Air 5 M1 Wi-Fi 64GB',
    idTag: '#5',
    sku: 'IPA-M1-64-BLU',
    category: 'Máy tính bảng',
    price: '14.990.000 đ',
    stock: 5,
    status: true,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=iPad',
  },
  {
    id: 6,
    name: 'Magic Keyboard with Touch ID',
    idTag: '#6',
    sku: 'MK-TID-WHT',
    category: 'Phụ kiện',
    price: '3.790.000 đ',
    stock: 0, // Hết hàng
    status: true,
    image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Keyboard',
  },
];

export default function ElectroAdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Toggle trạng thái hoạt động của sản phẩm (Switch)
  const toggleStatus = (id: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, status: !p.status } : p));
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-gray-50 font-sans text-gray-800 flex">
      
      {/* ================= LEFT SIDEBAR (Cố định) ================= */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between flex-shrink-0 h-full select-none">
        
        <div>
          {/* Logo Brand */}
          <div className="h-16 flex items-center px-6 gap-2 border-b border-gray-100">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm">
              <Package className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-gray-900 tracking-tight">ElectroAdmin</span>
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
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 shadow-sm shadow-blue-200">
                  <Package className="w-4 h-4" /> Sản phẩm
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <ShoppingCart className="w-4 h-4" /> Đơn hàng
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <Users className="w-4 h-4" /> Khách hàng
                </Link>
              </nav>
            </div>

            {/* Nhóm BÁO CÁO */}
            <div>
              <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">BÁO CÁO</p>
              <nav className="space-y-1">
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <TrendingUp className="w-4 h-4" /> Doanh thu
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                  <Warehouse className="w-4 h-4" /> Kho hàng
                </Link>
              </nav>
            </div>

          </div>
        </div>

        {/* Sidebar Footer (Cài đặt & Profile) */}
        <div className="p-4 border-t border-gray-100 space-y-3">
          <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
            <Settings className="w-4 h-4" /> Cài đặt
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition">
            <LogOut className="w-4 h-4" /> Đăng xuất
          </Link>

          {/* User Profile Card */}
          <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
            <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
              <img src="https://placehold.co/100x100/e2e8f0/64748b?text=MH" alt="Minh Hoàng" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-bold text-gray-900 truncate">Minh Hoàng</h4>
              <p className="text-[11px] text-gray-500 truncate">Quản trị viên</p>
            </div>
          </div>
        </div>

      </aside>

      {/* ================= RIGHT MAIN CONTENT AREA ================= */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 flex-shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm sản phẩm, SKU hoặc danh mục..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 transition"
            />
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Máy chủ: Hoạt động
          </div>
        </header>

        {/* Scrollable Data Table Container */}
        <main className="flex-1 overflow-y-auto p-8 flex flex-col">
          
          {/* Title & Action Buttons Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Danh sách Sản phẩm</h1>
              <p className="text-xs text-gray-500 mt-0.5">Quản lý kho hàng và thông tin sản phẩm trên toàn hệ thống.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-semibold text-gray-700 transition shadow-sm">
                <Download className="w-4 h-4" /> Xuất dữ liệu
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-sm font-semibold text-white transition shadow-sm shadow-blue-200">
                <Plus className="w-4 h-4" /> Thêm sản phẩm mới
              </button>
            </div>
          </div>

          {/* Table Toolbar (Bộ lọc) */}
          <div className="bg-white rounded-t-2xl border border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Filter className="w-4 h-4 text-gray-400" /> Bộ lọc 
              <span className="text-gray-400 font-normal">|</span> 
              <span className="text-xs text-gray-500 font-normal">Đang hiển thị {products.length} sản phẩm</span>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>

          {/* Data Table (Chiếm tối đa không gian w-full flex-1) */}
          <div className="bg-white border-x border-gray-200 flex-1 overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/70 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3.5 px-6 w-12">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                  </th>
                  <th className="py-3.5 px-4">Ảnh</th>
                  <th className="py-3.5 px-4">Tên sản phẩm</th>
                  <th className="py-3.5 px-4">SKU</th>
                  <th className="py-3.5 px-4">Danh mục</th>
                  <th className="py-3.5 px-4">Giá bán</th>
                  <th className="py-3.5 px-4">Tồn kho</th>
                  <th className="py-3.5 px-6">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {products.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    {/* Checkbox */}
                    <td className="py-4 px-6">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                    </td>
                    
                    {/* Ảnh */}
                    <td className="py-4 px-4">
                      <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden flex items-center justify-center p-1">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    </td>

                    {/* Tên sản phẩm */}
                    <td className="py-4 px-4">
                      <div className="font-bold text-gray-900 text-sm">{item.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">ID: {item.idTag}</div>
                    </td>

                    {/* SKU */}
                    <td className="py-4 px-4">
                      <span className="font-mono text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md border border-gray-200/60">
                        {item.sku}
                      </span>
                    </td>

                    {/* Danh mục */}
                    <td className="py-4 px-4">
                      <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                        {item.category}
                      </span>
                    </td>

                    {/* Giá bán */}
                    <td className="py-4 px-4 font-bold text-gray-900">
                      {item.price}
                    </td>

                    {/* Tồn kho */}
                    <td className="py-4 px-4">
                      {item.stock > 0 ? (
                        <span className="font-semibold text-gray-800">{item.stock}</span>
                      ) : (
                        <span className="text-xs font-bold text-red-500 bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-full">
                          Hết hàng
                        </span>
                      )}
                    </td>

                    {/* Trạng thái (Toggle Switch) */}
                    <td className="py-4 px-6">
                      <button 
                        onClick={() => toggleStatus(item.id)}
                        className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out cursor-pointer ${
                          item.status ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <div 
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                            item.status ? 'translate-x-5' : 'translate-x-0'
                          }`} 
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Toolbar (Phân trang ở dưới cùng) */}
          <div className="bg-white rounded-b-2xl border border-gray-200 px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">
              Sản phẩm mỗi trang: <span className="font-bold text-gray-700">6</span>
            </span>

            <div className="flex items-center gap-1.5">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Trước
              </button>

              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition ${
                    currentPage === page 
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-200' 
                      : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, 3))}
                disabled={currentPage === 3}
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Sau
              </button>
            </div>
          </div>

        </main>
      </div>

    </div>
  );
}