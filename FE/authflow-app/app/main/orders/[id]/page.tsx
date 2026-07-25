import React from 'react';
import Link from 'next/link';

// Thêm 'async' và đổi kiểu dữ liệu của params thành Promise cho Next.js 15+
export default async function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  // Dùng await để unwrap (mở khóa) params
  const resolvedParams = await params;
  
  // Trích xuất ID từ URL
  const orderId = resolvedParams?.id || 'EHB-987210293';

  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-gray-800 pb-20">
      <div className="container mx-auto max-w-5xl px-4 py-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <Link href="/main/orders" className="inline-flex items-center text-sm font-medium text-blue-500 hover:text-blue-600 transition mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            Quay lại Đơn hàng của tôi
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Chi tiết vận chuyển</h1>
              <p className="text-sm text-gray-500">Đơn hàng #{orderId} • Đã đặt ngày 20 Tháng 10, 2023</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition flex items-center gap-2 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                Xuất hóa đơn
              </button>
              <button className="px-4 py-2 bg-[#2596be] text-white rounded-lg text-sm font-medium hover:bg-[#1f7ca0] transition shadow-sm">
                Yêu cầu hỗ trợ
              </button>
            </div>
          </div>
        </div>

        {/* Stepper Section: Lộ trình đơn hàng */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
              <h2 className="text-lg font-bold text-gray-900">Lộ trình đơn hàng</h2>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">TRẠNG THÁI HIỆN TẠI</p>
              <p className="text-[#2596be] font-medium">Đang trên đường đến trạm trung chuyển</p>
            </div>
          </div>

          {/* Stepper Graphic */}
          <div className="relative max-w-4xl mx-auto px-4 sm:px-10 mt-6 mb-4">
            {/* Background Line */}
            <div className="absolute top-6 left-10 right-10 h-[2px] bg-gray-200 z-0"></div>
            {/* Active Line (fills up to step 3) */}
            <div className="absolute top-6 left-10 w-[66%] h-[2px] bg-[#2596be] z-0"></div>
            
            <div className="relative z-10 flex justify-between">
              {/* Step 1: Đã đặt hàng */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#2596be] text-white flex items-center justify-center border-4 border-white shadow-sm mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                </div>
                <p className="text-sm font-semibold text-gray-900">Đã đặt hàng</p>
                <p className="text-xs text-gray-500 mt-1">10:30, 20/10</p>
              </div>

              {/* Step 2: Đã đóng gói */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#2596be] text-white flex items-center justify-center border-4 border-white shadow-sm mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                </div>
                <p className="text-sm font-semibold text-gray-900">Đã đóng gói</p>
                <p className="text-xs text-gray-500 mt-1">14:15, 20/10</p>
              </div>

              {/* Step 3: Đang vận chuyển (Active) */}
              <div className="flex flex-col items-center relative">
                {/* Tooltip badge */}
                <div className="absolute -top-10 bg-blue-50 text-[#2596be] px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  ● Đang di chuyển
                </div>
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#2596be] text-[#2596be] flex items-center justify-center shadow-md mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
                </div>
                <p className="text-sm font-semibold text-[#2596be]">Đang vận chuyển</p>
                <p className="text-xs text-gray-500 mt-1">Hà Nội ➔ TP.HCM</p>
              </div>

              {/* Step 4: Đang giao hàng (Pending) */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 text-gray-400 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                </div>
                <p className="text-sm font-semibold text-gray-400">Đang giao hàng</p>
                <p className="text-xs text-gray-400 mt-1">Dự kiến: 24/10</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Left Column (1/3): Shipping Info */}
          <div className="md:col-span-1 flex flex-col gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-base font-bold text-gray-900">Thông tin vận chuyển</h3>
                  <p className="text-sm text-gray-500 mt-1">Đơn vị vận chuyển tiêu chuẩn</p>
                </div>
                <span className="bg-cyan-50 text-cyan-600 px-2 py-1 rounded text-xs font-semibold">Giao hàng nhanh</span>
              </div>

              <div className="mb-6">
                <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">MÃ VẬN ĐƠN</p>
                <div className="flex justify-between items-center bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <span className="font-mono text-sm text-gray-900 font-medium">VN29384756102</span>
                  <button className="text-gray-400 hover:text-gray-600 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" /></svg>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                      <img src="https://placehold.co/100x100/e2e8f0/64748b?text=NV" alt="Driver Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Nguyễn Văn Nam</h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 text-yellow-400"><path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" /></svg>
                      Tài xế đối tác 5 sao
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.08-7.076-6.975l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                  </button>
                  <button className="w-8 h-8 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] font-bold text-gray-500 flex items-center gap-1 mb-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    DỰ KIẾN GIAO
                  </p>
                  <p className="text-sm font-semibold text-gray-900">Thứ Năm, 24 Tháng 10</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-500 flex items-center gap-1 mb-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                    ĐIỂM ĐẾN
                  </p>
                  <p className="text-sm font-semibold text-gray-900">Quận 1, TP. HCM</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50/60 rounded-2xl border border-blue-100 p-6">
              <p className="text-sm font-bold text-[#2596be] flex items-center gap-2 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                Cập nhật mới nhất
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Đơn hàng đã rời kho phân loại <span className="font-semibold">TP. Hồ Chí Minh</span> vào lúc 08:30 sáng nay. Dự kiến sẽ được giao tới bạn trong 24h tới.
              </p>
            </div>
          </div>

          {/* Right Column (2/3): Product List & Summary */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Danh sách sản phẩm</h3>
                  <p className="text-sm text-gray-500">Tổng cộng 03 sản phẩm</p>
                </div>
                <span className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-md text-xs font-semibold">Đã thanh toán</span>
              </div>

              {/* Product Items */}
              <div className="flex flex-col gap-6 mb-8">
                {/* Item 1 */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img src="https://placehold.co/100x100/e2e8f0/64748b?text=Sony" alt="Tai nghe Sony" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900 line-clamp-1">Tai nghe Sony WH-1000XM5 Wireless Noise Canceling</h4>
                    <p className="text-xs text-gray-500 mt-1">Màu sắc: Midnight Blue</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">x1</span>
                      <span className="text-sm font-bold text-[#2596be]">8.490.000₫</span>
                    </div>
                  </div>
                  <a href="#" className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 font-medium whitespace-nowrap">
                    Chi tiết <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                  </a>
                </div>
                <hr className="border-gray-100" />
                
                {/* Item 2 */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img src="https://placehold.co/100x100/e2e8f0/64748b?text=Keychron" alt="Bàn phím" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900 line-clamp-1">Bàn phím cơ Keychron Q1 Pro QMK/VIA Wireless Custom</h4>
                    <p className="text-xs text-gray-500 mt-1">Switch: Gateron Jupiter Red</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">x1</span>
                      <span className="text-sm font-bold text-[#2596be]">4.250.000₫</span>
                    </div>
                  </div>
                  <a href="#" className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 font-medium whitespace-nowrap">
                    Chi tiết <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                  </a>
                </div>
                <hr className="border-gray-100" />

                {/* Item 3 */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img src="https://placehold.co/100x100/e2e8f0/64748b?text=Logitech" alt="Chuột" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900 line-clamp-1">Chuột Logitech MX Master 3S For Mac</h4>
                    <p className="text-xs text-gray-500 mt-1">Màu sắc: Pale Gray</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">x1</span>
                      <span className="text-sm font-bold text-[#2596be]">2.490.000₫</span>
                    </div>
                  </div>
                  <a href="#" className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 font-medium whitespace-nowrap">
                    Chi tiết <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                  </a>
                </div>
              </div>

              {/* Order Summary Table */}
              <div className="border-t border-gray-100 pt-6">
                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between items-center text-gray-600">
                    <span>Tạm tính:</span>
                    <span className="font-semibold text-gray-900">15.230.000₫</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-600">
                    <span>Phí vận chuyển:</span>
                    <span className="font-semibold text-green-500">Miễn phí</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-600">
                    <span>Giảm giá voucher:</span>
                    <span className="font-semibold text-red-500">-200.000₫</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-dashed border-gray-200">
                  <span className="text-lg font-bold text-gray-900">Tổng cộng:</span>
                  <span className="text-2xl font-bold text-[#2596be]">15.030.000₫</span>
                </div>
              </div>

            </div>

            {/* Support Actions */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <button className="flex items-center justify-center gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-cyan-300 hover:shadow-sm transition">
                <div className="w-10 h-10 rounded-full bg-cyan-50 text-[#2596be] flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.08-7.076-6.975l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-gray-900">Gọi hỗ trợ</h4>
                  <p className="text-xs text-gray-500">Hotline 24/7</p>
                </div>
              </button>
              <button className="flex items-center justify-center gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-green-300 hover:shadow-sm transition">
                <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-gray-900">Chat trực tuyến</h4>
                  <p className="text-xs text-gray-500">Phản hồi tức thì</p>
                </div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}