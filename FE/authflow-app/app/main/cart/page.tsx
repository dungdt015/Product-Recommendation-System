import React from 'react';
// Import Component CouponModal vào
import CouponModal from '@/components/features/storefront/CouponModal';

export default function CartPage() {
  return (
    <div className="min-h-screen bg-[#fcfcfc] font-sans text-gray-800">
      {/* Main Container */}
      <div className="container mx-auto px-4 py-10 max-w-6xl">
        
        {/* Back Link */}
        <div className="mb-6">
          <a href="#" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-cyan-500 transition">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            Tiếp tục mua sắm
          </a>
        </div>

        {/* Title */}
        <div className="flex items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Giỏ hàng của bạn</h1>
          <span className="text-gray-500 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">3 sản phẩm</span>
        </div>

        {/* Layout Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT COLUMN: Product List (2/3) */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              {/* List Header */}
              <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-cyan-400 focus:ring-cyan-400 cursor-pointer" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-cyan-500 transition">Chọn tất cả (3)</span>
                </label>
                <button className="text-sm text-gray-500 hover:text-red-500 transition font-medium">Xóa các mục đã chọn</button>
              </div>

              {/* --- Product Item 1 --- */}
              <div className="flex gap-5 py-6 border-b border-gray-100">
                <div className="flex items-start pt-2">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-cyan-400 focus:ring-cyan-400 cursor-pointer" />
                </div>
                <div className="w-24 h-24 md:w-28 md:h-28 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
                  <img src="https://placehold.co/200x200/e2e8f0/64748b?text=Nike+Pegasus" alt="Giày Chạy Bộ Nike" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col md:flex-row justify-between items-start mb-1 gap-2">
                      <h3 className="font-semibold text-gray-900 text-base leading-tight md:pr-4">Giày Chạy Bộ Nike Air Zoom Pegasus 40</h3>
                      <span className="font-bold text-gray-900 whitespace-nowrap text-lg">3.500.000₫</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Màu: Trắng/Xanh - Size: 42</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-9 bg-white">
                      <button className="px-3 h-full text-gray-500 hover:bg-gray-100 transition">-</button>
                      <input type="text" value="1" readOnly className="w-10 text-center h-full text-sm outline-none border-l border-r border-gray-200 font-medium text-gray-700" />
                      <button className="px-3 h-full text-gray-500 hover:bg-gray-100 transition">+</button>
                    </div>
                    <button className="text-gray-400 hover:text-red-500 flex items-center gap-1.5 text-sm transition font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                      Xóa
                    </button>
                  </div>
                </div>
              </div>

              {/* --- Product Item 2 --- */}
              <div className="flex gap-5 py-6 border-b border-gray-100">
                <div className="flex items-start pt-2">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-cyan-400 focus:ring-cyan-400 cursor-pointer" />
                </div>
                <div className="w-24 h-24 md:w-28 md:h-28 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
                  <img src="https://placehold.co/200x200/e2e8f0/64748b?text=Jacket+Pro" alt="Áo Khoác Gió" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col md:flex-row justify-between items-start mb-1 gap-2">
                      <h3 className="font-semibold text-gray-900 text-base leading-tight md:pr-4">Áo Khoác Gió Thể Thao Pro-Tech</h3>
                      <span className="font-bold text-gray-900 whitespace-nowrap text-lg">2.500.000₫</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Màu: Đen Nhám - Size: L</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-9 bg-white">
                      <button className="px-3 h-full text-gray-500 hover:bg-gray-100 transition">-</button>
                      <input type="text" value="2" readOnly className="w-10 text-center h-full text-sm outline-none border-l border-r border-gray-200 font-medium text-gray-700" />
                      <button className="px-3 h-full text-gray-500 hover:bg-gray-100 transition">+</button>
                    </div>
                    <button className="text-gray-400 hover:text-red-500 flex items-center gap-1.5 text-sm transition font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                      Xóa
                    </button>
                  </div>
                </div>
              </div>

              {/* --- Product Item 3 --- */}
              <div className="flex gap-5 py-6">
                <div className="flex items-start pt-2">
                  <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-cyan-400 focus:ring-cyan-400 cursor-pointer" />
                </div>
                <div className="w-24 h-24 md:w-28 md:h-28 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
                  <img src="https://placehold.co/200x200/e2e8f0/64748b?text=Headphone" alt="Tai nghe Studio Pro" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col md:flex-row justify-between items-start mb-1 gap-2">
                      <h3 className="font-semibold text-gray-900 text-base leading-tight md:pr-4">Tai Nghe Không Dây Studio Pro</h3>
                      <span className="font-bold text-gray-900 whitespace-nowrap text-lg">5.900.000₫</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Màu: Xám Không Gian</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-9 bg-white">
                      <button className="px-3 h-full text-gray-500 hover:bg-gray-100 transition">-</button>
                      <input type="text" value="1" readOnly className="w-10 text-center h-full text-sm outline-none border-l border-r border-gray-200 font-medium text-gray-700" />
                      <button className="px-3 h-full text-gray-500 hover:bg-gray-100 transition">+</button>
                    </div>
                    <button className="text-gray-400 hover:text-red-500 flex items-center gap-1.5 text-sm transition font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                      Xóa
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Banners Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-cyan-50/50 border border-cyan-100 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition cursor-default">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 text-cyan-500 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-0.5">Giao hàng nhanh</h4>
                  <p className="text-xs text-gray-500">Từ 2-3 ngày làm việc</p>
                </div>
              </div>
              
              <div className="bg-purple-50/50 border border-purple-100 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition cursor-default">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 text-purple-500 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-0.5">Bảo hành chính hãng</h4>
                  <p className="text-xs text-gray-500">Đổi trả trong 30 ngày</p>
                </div>
              </div>

              <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition cursor-default">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 text-orange-500 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-0.5">Thanh toán bảo mật</h4>
                  <p className="text-xs text-gray-500">Nhiều phương thức linh hoạt</p>
                </div>
              </div>
            </div>

          </div>
          
          {/* RIGHT COLUMN: Sticky Order Summary (1/3) */}
          <div className="w-full lg:w-1/3">
            {/* STICKY CONTAINER: This wrapper handles the scroll effect */}
            <div className="sticky top-6 flex flex-col gap-6">
              
              {/* Order Summary Card */}
              <div className="bg-white rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.04)] border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Tóm tắt đơn hàng</h3>
                
                <div className="space-y-4 text-sm mb-6">
                  <div className="flex justify-between items-center text-gray-600">
                    <span>Tạm tính (2 sản phẩm)</span>
                    <span className="font-semibold text-gray-900">6.000.000₫</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-600">
                    <span>Phí vận chuyển dự kiến</span>
                    <span className="font-semibold text-gray-900">35.000₫</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-600">
                    <span>Giảm giá khuyến mãi</span>
                    <span className="font-semibold text-red-500">-0₫</span>
                  </div>
                </div>

                {/* Promo Code Input - ĐÃ TÍCH HỢP COUPON MODAL TẠI ĐÂY */}
                <div className="mb-6 border-t border-dashed border-gray-200 pt-6 flex flex-col">
                  <p className="text-sm font-semibold text-gray-900 mb-3 w-full">Mã giảm giá / Voucher</p>
                  <div className="w-full flex justify-between items-center bg-gray-50 border border-gray-200 rounded-lg p-2 pl-4 mb-2">
                    <span className="text-sm text-gray-500">Chưa chọn mã giảm giá</span>
                    {/* Render CouponModal ở đây */}
                    <CouponModal />
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-5 mb-6">
                  <div className="flex justify-between items-end mb-1">
                    <span className="font-bold text-gray-900 text-base">Tổng cộng</span>
                    <span className="text-2xl font-bold text-cyan-400 tracking-tight">6.035.000₫</span>
                  </div>
                  <p className="text-right text-[11px] text-gray-400 uppercase tracking-wider">(Đã bao gồm thuế VAT)</p>
                </div>

                <button className="w-full bg-cyan-400 hover:bg-cyan-500 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-cyan-200 mb-4 flex justify-center items-center gap-2">
                  Tiến hành thanh toán
                </button>
                <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  Giao dịch an toàn & bảo mật
                </p>
              </div>

              {/* Support Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900">Cần hỗ trợ?</h4>
                  <p className="text-xs text-gray-500 mb-1">Liên hệ với chuyên gia tư vấn của chúng tôi</p>
                  <a href="tel:19001234" className="font-bold text-cyan-500 text-sm hover:underline">1900 1234</a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}