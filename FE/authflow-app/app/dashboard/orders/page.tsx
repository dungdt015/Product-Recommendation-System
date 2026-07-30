'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, Filter, Download, MoreVertical, 
  Package, User, MapPin, CheckCircle2, Clock, Truck, XCircle, ChevronDown 
} from 'lucide-react';

interface Order {
  id: string;
  customerName: string;
  date: string;
  total: string;
  status: 'Đang chuẩn bị' | 'Đang giao' | 'Chờ xử lý' | 'Đã giao' | 'Đã hủy';
  statusCode: 'preparing' | 'shipping' | 'pending' | 'completed' | 'cancelled';
  email: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: { name: string; sku: string; price: string; quantity: number; image: string }[];
  subtotal: string;
  shippingFee: string;
  tax: string;
}

const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2024-8841',
    customerName: 'Nguyễn Văn Anh',
    date: '24/05/2024',
    total: '4.250.000 đ',
    status: 'Đang chuẩn bị',
    statusCode: 'preparing',
    email: 'anh.nguyen@email.com',
    phone: '090 123 4567',
    address: '123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
    paymentMethod: 'Chuyển khoản ngân hàng',
    items: [
      { name: 'Tai nghe Bluetooth Sony WH-1000XM5', sku: 'PROD-001', price: '3.500.000 đ', quantity: 1, image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Sony' },
      { name: 'Cáp sạc USB-C 2m Fast Charge', sku: 'PROD-002', price: '750.000 đ', quantity: 1, image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Cable' }
    ],
    subtotal: '4.250.000 đ',
    shippingFee: 'Miễn phí',
    tax: '0 đ'
  },
  {
    id: 'ORD-2024-8842',
    customerName: 'Trần Thị Mai',
    date: '23/05/2024',
    total: '12.800.000 đ',
    status: 'Đang giao',
    statusCode: 'shipping',
    email: 'mai.tran@email.com',
    phone: '091 987 6543',
    address: '456 Hai Bà Trưng, Phường 8, Quận 3, TP. Hồ Chí Minh',
    paymentMethod: 'Thanh toán khi nhận hàng (COD)',
    items: [
      { name: 'iPad Air 5 M1 10.9 inch Wifi 64GB', sku: 'PROD-005', price: '12.800.000 đ', quantity: 1, image: 'https://placehold.co/100x100/e2e8f0/64748b?text=iPad' }
    ],
    subtotal: '12.800.000 đ',
    shippingFee: 'Miễn phí',
    tax: '0 đ'
  },
  {
    id: 'ORD-2024-8843',
    customerName: 'Lê Hoàng Long',
    date: '23/05/2024',
    total: '2.150.000 đ',
    status: 'Chờ xử lý',
    statusCode: 'pending',
    email: 'long.le@email.com',
    phone: '098 333 2221',
    address: '789 Cách Mạng Tháng 8, Quận 10, TP. Hồ Chí Minh',
    paymentMethod: 'Ví MoMo',
    items: [
      { name: 'Bàn phím cơ không dây Lofree Flow', sku: 'PROD-010', price: '2.150.000 đ', quantity: 1, image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Keyboard' }
    ],
    subtotal: '2.150.000 đ',
    shippingFee: '0 đ',
    tax: '0 đ'
  },
  {
    id: 'ORD-2024-8844',
    customerName: 'Phạm Minh Đức',
    date: '22/05/2024',
    total: '950.000 đ',
    status: 'Đã giao',
    statusCode: 'completed',
    email: 'duc.pham@email.com',
    phone: '097 555 4443',
    address: '12 Hoàng Văn Thụ, Quận Phú Nhuận, TP. Hồ Chí Minh',
    paymentMethod: 'Chuyển khoản ngân hàng',
    items: [
      { name: 'Chuột Logitech Signature M650', sku: 'PROD-015', price: '950.000 đ', quantity: 1, image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Mouse' }
    ],
    subtotal: '950.000 đ',
    shippingFee: '0 đ',
    tax: '0 đ'
  },
  {
    id: 'ORD-2024-8845',
    customerName: 'Hoàng Minh Ngọc',
    date: '21/05/2024',
    total: '15.500.000 đ',
    status: 'Đã hủy',
    statusCode: 'cancelled',
    email: 'ngoc.hoang@email.com',
    phone: '093 111 2233',
    address: '99 Nguyễn Thị Minh Khai, Quận 1, TP. Hồ Chí Minh',
    paymentMethod: 'Thẻ tín dụng Visa/Mastercard',
    items: [
      { name: 'Màn hình Dell UltraSharp U2723QE 27"', sku: 'PROD-020', price: '15.500.000 đ', quantity: 1, image: 'https://placehold.co/100x100/e2e8f0/64748b?text=Monitor' }
    ],
    subtotal: '15.500.000 đ',
    shippingFee: 'Miễn phí',
    tax: '0 đ'
  }
];

export default function OrderMasterDashboard() {
  const [selectedOrder, setSelectedOrder] = useState<Order>(MOCK_ORDERS[0]);
  const [statusFilter, setStatusFilter] = useState(selectedOrder.status);

  // Hàm hiển thị badge trạng thái
  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'Đang chuẩn bị':
        return <span className="inline-flex items-center gap-1 bg-cyan-50 text-cyan-600 px-2.5 py-1 rounded-full text-xs font-semibold"><Clock className="w-3 h-3"/> Đang chuẩn bị</span>;
      case 'Đang giao':
        return <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full text-xs font-semibold"><Truck className="w-3 h-3"/> Đang giao</span>;
      case 'Chờ xử lý':
        return <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full text-xs font-semibold"><Clock className="w-3 h-3"/> Chờ xử lý</span>;
      case 'Đã giao':
        return <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full text-xs font-semibold"><CheckCircle2 className="w-3 h-3"/> Đã giao</span>;
      case 'Đã hủy':
        return <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 px-2.5 py-1 rounded-full text-xs font-semibold"><XCircle className="w-3 h-3"/> Đã hủy</span>;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-gray-50 font-sans text-gray-800 flex flex-col justify-between">
      
      {/* ================= TOP NAVIGATION BAR ================= */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0 z-20">
        <div className="flex items-center gap-8">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 text-cyan-500 font-bold text-lg">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-white shadow-sm">
              <Package className="w-5 h-5" />
            </div>
            <span className="text-gray-900 tracking-tight">OrderMaster <span className="text-cyan-500 font-normal">Admin</span></span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#" className="text-cyan-500 border-b-2 border-cyan-500 h-16 flex items-center">Quản lý đơn hàng</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900 h-16 flex items-center transition-colors">Sản phẩm</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900 h-16 flex items-center transition-colors">Khách hàng</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900 h-16 flex items-center transition-colors">Báo cáo</Link>
          </nav>
        </div>

        {/* Right Search & Profile */}
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm đơn hàng..." 
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-cyan-500 transition"
            />
          </div>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition">
            <Filter className="w-4 h-4" />
          </button>
          <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200 ring-2 ring-gray-100 cursor-pointer">
            <img src="https://placehold.co/100x100/e2e8f0/64748b?text=Admin" alt="Admin Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT LAYOUT (SCROLLABLE) ================= */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-6">
          
          {/* ================= LEFT COLUMN: ORDERS LIST (Width: ~40%) ================= */}
          <div className="w-full lg:w-5/12 flex flex-col gap-4">
            
            {/* List Header */}
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div>
                <h1 className="text-lg font-bold text-gray-900">Danh sách đơn hàng</h1>
                <p className="text-xs text-gray-500">Tổng cộng {MOCK_ORDERS.length} đơn hàng được tìm thấy</p>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 transition">
                <Download className="w-3.5 h-3.5" /> Xuất dữ liệu
              </button>
            </div>

            {/* Scrollable Order Cards List */}
            <div className="flex flex-col gap-3">
              {MOCK_ORDERS.map((order) => {
                const isSelected = selectedOrder.id === order.id;
                return (
                  <div 
                    key={order.id}
                    onClick={() => {
                      setSelectedOrder(order);
                      setStatusFilter(order.status);
                    }}
                    className={`bg-white p-4 rounded-2xl border transition-all cursor-pointer shadow-sm flex flex-col gap-3 ${
                      isSelected 
                        ? "border-cyan-400 ring-2 ring-cyan-400/10 bg-cyan-50/20" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-semibold text-gray-400">{order.id}</span>
                        <h3 className="font-bold text-gray-900 text-base">{order.customerName}</h3>
                      </div>
                      <div>{renderStatusBadge(order.status)}</div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-gray-100 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {order.date}
                      </span>
                      <span className="font-bold text-gray-900 text-sm">{order.total}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* ================= RIGHT COLUMN: ORDER DETAILS (Width: ~60%) ================= */}
          <div className="w-full lg:w-7/12">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              
              {/* Detail Header */}
              <div className="flex justify-between items-start pb-6 border-b border-gray-100 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    Chi tiết đơn hàng #{selectedOrder.id}
                  </h2>
                  <p className="text-xs text-gray-500">
                    Đã đặt ngày {selectedOrder.date} • {selectedOrder.paymentMethod}
                  </p>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              {/* Customer & Shipping Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Thông tin khách hàng */}
                <div className="bg-gray-50/60 p-4 rounded-xl border border-gray-100">
                  <h4 className="text-xs font-bold text-cyan-600 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                    <User className="w-4 h-4" /> Thông tin khách hàng
                  </h4>
                  <div className="space-y-1.5 text-sm">
                    <p className="text-xs text-gray-400 font-medium">Họ và tên</p>
                    <p className="font-semibold text-gray-900">{selectedOrder.customerName}</p>
                    <p className="text-xs text-gray-400 font-medium pt-1">Email</p>
                    <p className="text-gray-700">{selectedOrder.email}</p>
                    <p className="text-xs text-gray-400 font-medium pt-1">Số điện thoại</p>
                    <p className="text-gray-700">{selectedOrder.phone}</p>
                  </div>
                </div>

                {/* Địa chỉ giao hàng */}
                <div className="bg-gray-50/60 p-4 rounded-xl border border-gray-100">
                  <h4 className="text-xs font-bold text-cyan-600 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                    <MapPin className="w-4 h-4" /> Địa chỉ giao hàng
                  </h4>
                  <div className="space-y-1.5 text-sm h-full flex flex-col justify-between">
                    <div>
                      <p className="text-gray-800 leading-relaxed font-medium">{selectedOrder.address}</p>
                    </div>
                    <div className="pt-3 border-t border-gray-200/60 text-xs text-gray-500">
                      Hình thức: <span className="font-medium text-gray-800">{selectedOrder.paymentMethod}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Products List Section */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-xs font-bold text-cyan-600 uppercase tracking-wider flex items-center gap-1.5">
                    <Package className="w-4 h-4" /> Sản phẩm đã mua
                  </h4>
                  <span className="text-xs text-gray-400 font-medium">{selectedOrder.items.length} mặt hàng</span>
                </div>

                <div className="flex flex-col gap-3">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-white shadow-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 overflow-hidden flex-shrink-0 flex items-center justify-center">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h5 className="text-sm font-bold text-gray-900 leading-tight">{item.name}</h5>
                          <p className="text-xs text-gray-400 mt-0.5">Mã: {item.sku}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">{item.price} x {item.quantity}</p>
                        <p className="text-sm font-bold text-gray-900">{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Update & Calculation */}
              <div className="pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                
                {/* Status Updater */}
                <div className="w-full md:w-auto flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Cập nhật trạng thái</label>
                  <div className="flex gap-2">
                    <div className="relative">
                      <select 
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 outline-none focus:border-cyan-500 cursor-pointer shadow-xs"
                      >
                        <option value="Chờ xử lý">Chờ xử lý</option>
                        <option value="Đang chuẩn bị">Đang chuẩn bị</option>
                        <option value="Đang giao">Đang giao</option>
                        <option value="Đã giao">Đã giao</option>
                        <option value="Đã hủy">Đã hủy</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                    <button 
                      onClick={() => {
                        selectedOrder.status = statusFilter;
                      }}
                      className="bg-cyan-400 hover:bg-cyan-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition shadow-sm flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Cập nhật đơn hàng
                    </button>
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="w-full md:w-56 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>Tạm tính</span>
                    <span className="font-medium text-gray-800">{selectedOrder.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>Phí vận chuyển</span>
                    <span className="font-medium text-emerald-600">{selectedOrder.shippingFee}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>Thuế (VAT 8%)</span>
                    <span className="font-medium text-gray-800">{selectedOrder.tax}</span>
                  </div>
                  <div className="pt-2 border-t border-dashed border-gray-200 flex justify-between items-center">
                    <span className="font-bold text-gray-900 text-sm">Tổng thanh toán</span>
                    <span className="text-xl font-black text-cyan-500">{selectedOrder.total}</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="h-12 bg-white border-t border-gray-200 px-6 flex items-center justify-between text-xs text-gray-400 flex-shrink-0 z-20">
        <div>
          <span className="font-bold text-gray-700">OrderMaster</span> © 2024 OrderMaster Admin Portal. Tất cả quyền được bảo lưu.
        </div>
        <div className="flex gap-6 font-medium">
          <Link href="#" className="hover:text-gray-700 transition">Trợ giúp & Hỗ trợ</Link>
          <Link href="#" className="hover:text-gray-700 transition">Điều khoản dịch vụ</Link>
          <Link href="#" className="hover:text-gray-700 transition">Bảo mật hệ thống</Link>
        </div>
      </footer>

    </div>
  );
}