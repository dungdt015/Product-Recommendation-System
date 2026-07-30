import React from 'react';

export default function CartCrossSellPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 pb-20">
      {/* Main Container */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        
        {/* Header Section */}
        <div className="flex justify-between items-end border-b border-gray-200 pb-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Giỏ hàng của bạn</h1>
          <span className="text-gray-500 text-sm font-medium">2 sản phẩm</span>
        </div>

        {/* Layout Grid */}
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* LEFT COLUMN: Cart Items & Cross-sell (2/3) */}
          <div className="w-full lg:w-2/3 flex flex-col gap-8">
            
            {/* Cart Items List */}
            <div className="flex flex-col">
              {/* Product 1 */}
              <div className="flex gap-6 py-6 border-b border-gray-100">
                <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src="https://placehold.co/200x200/e2e8f0/64748b?text=Headphone" alt="Headphone" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Âm thanh</p>
                      <h3 className="font-semibold text-gray-900 text-base">Tai nghe Chống ồn Không dây WH-1000XM5</h3>
                    </div>
                    <span className="font-bold text-gray-900 whitespace-nowrap">8.490.000 ₫</span>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden h-8">
                      <button className="px-3 text-gray-500 hover:bg-gray-50 transition">-</button>
                      <input type="text" value="1" readOnly className="w-8 text-center text-sm outline-none font-medium text-gray-700" />
                      <button className="px-3 text-gray-500 hover:bg-gray-50 transition">+</button>
                    </div>
                    <button className="text-red-400 hover:text-red-600 flex items-center gap-1 text-sm transition">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                      Xóa
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 2 */}
              <div className="flex gap-6 py-6 border-b border-gray-100">
                <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src="https://placehold.co/200x200/e2e8f0/64748b?text=Keyboard" alt="Keyboard" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Phụ kiện</p>
                      <h3 className="font-semibold text-gray-900 text-base">Bàn phím Cơ Custom K8 Pro QMK/VIA</h3>
                    </div>
                    <span className="font-bold text-gray-900 whitespace-nowrap">2.250.000 ₫</span>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden h-8">
                      <button className="px-3 text-gray-500 hover:bg-gray-50 transition">-</button>
                      <input type="text" value="1" readOnly className="w-8 text-center text-sm outline-none font-medium text-gray-700" />
                      <button className="px-3 text-gray-500 hover:bg-gray-50 transition">+</button>
                    </div>
                    <button className="text-red-400 hover:text-red-600 flex items-center gap-1 text-sm transition">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* CROSS-SELL SECTION: "Thường được mua cùng nhau" */}
            <div className="bg-gray-50/50 border border-gray-100 rounded-2xl p-6 relative">
              
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Thường được mua cùng nhau</h3>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:border-cyan-400 hover:text-cyan-500 transition shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                  </button>
                  <button className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:border-cyan-400 hover:text-cyan-500 transition shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                  </button>
                </div>
              </div>

              {/* Horizontal Scroll Carousel */}
              <div className="flex overflow-x-auto gap-4 pb-4 snap-x hide-scrollbar">
                
                {/* Cross-sell Item 1 */}
                <div className="min-w-[140px] flex flex-col gap-3 snap-start relative group">
                  <div className="w-full h-32 bg-white rounded-xl relative overflow-hidden border border-gray-100 shadow-sm">
                    <img src="https://placehold.co/150x150/e2e8f0/64748b?text=Stand" alt="Giá treo" className="w-full h-full object-cover" />
                    <button className="absolute bottom-2 right-2 w-7 h-7 bg-cyan-400 text-white rounded-full flex items-center justify-center shadow-md hover:bg-cyan-500 transition transform opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                    </button>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 leading-tight mb-1 line-clamp-2">Giá treo tai nghe Gỗ Sồi</h4>
                    <p className="text-xs font-bold text-cyan-500">450.000 ₫</p>
                  </div>
                </div>

                {/* Cross-sell Item 2 */}
                <div className="min-w-[140px] flex flex-col gap-3 snap-start relative group">
                  <div className="w-full h-32 bg-white rounded-xl relative overflow-hidden border border-gray-100 shadow-sm">
                    <img src="https://placehold.co/150x150/e2e8f0/64748b?text=Mousepad" alt="Mousepad" className="w-full h-full object-cover" />
                    <button className="absolute bottom-2 right-2 w-7 h-7 bg-cyan-400 text-white rounded-full flex items-center justify-center shadow-md hover:bg-cyan-500 transition transform opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                    </button>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 leading-tight mb-1 line-clamp-2">Miếng lót chuột Da Bò</h4>
                    <p className="text-xs font-bold text-cyan-500">680.000 ₫</p>
                  </div>
                </div>

                {/* Cross-sell Item 3 */}
                <div className="min-w-[140px] flex flex-col gap-3 snap-start relative group">
                  <div className="w-full h-32 bg-white rounded-xl relative overflow-hidden border border-gray-100 shadow-sm">
                    <img src="https://placehold.co/150x150/e2e8f0/64748b?text=CleaningKit" alt="Vệ sinh" className="w-full h-full object-cover" />
                    <button className="absolute bottom-2 right-2 w-7 h-7 bg-cyan-400 text-white rounded-full flex items-center justify-center shadow-md hover:bg-cyan-500 transition transform opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                    </button>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 leading-tight mb-1 line-clamp-2">Bộ vệ sinh bàn phím</h4>
                    <p className="text-xs font-bold text-cyan-500">125.000 ₫</p>
                  </div>
                </div>

                {/* Cross-sell Item 4 */}
                <div className="min-w-[140px] flex flex-col gap-3 snap-start relative group">
                  <div className="w-full h-32 bg-white rounded-xl relative overflow-hidden border border-gray-100 shadow-sm">
                    <img src="https://placehold.co/150x150/e2e8f0/64748b?text=Cable" alt="Cáp sạc" className="w-full h-full object-cover" />
                    <button className="absolute bottom-2 right-2 w-7 h-7 bg-cyan-400 text-white rounded-full flex items-center justify-center shadow-md hover:bg-cyan-500 transition transform opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                    </button>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 leading-tight mb-1 line-clamp-2">Cáp sạc USB-C Bọc Dù</h4>
                    <p className="text-xs font-bold text-cyan-500">290.000 ₫</p>
                  </div>
                </div>

                {/* Cross-sell Item 5 */}
                <div className="min-w-[140px] flex flex-col gap-3 snap-start relative group">
                  <div className="w-full h-32 bg-white rounded-xl relative overflow-hidden border border-gray-100 shadow-sm">
                    <img src="https://placehold.co/150x150/e2e8f0/64748b?text=Light" alt="Đèn LED" className="w-full h-full object-cover" />
                    <button className="absolute bottom-2 right-2 w-7 h-7 bg-cyan-400 text-white rounded-full flex items-center justify-center shadow-md hover:bg-cyan-500 transition transform opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                    </button>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 leading-tight mb-1 line-clamp-2">Đèn LED treo màn hình</h4>
                    <p className="text-xs font-bold text-cyan-500">1.150.000 ₫</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          {/* RIGHT COLUMN: Order Summary (1/3) */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-6">
              
              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Tổng đơn hàng</h3>
                
                <div className="space-y-4 text-sm mb-6 pb-6 border-b border-gray-100">
                  <div className="flex justify-between text-gray-600">
                    <span>Tạm tính</span>
                    <span className="font-medium text-gray-900">10.740.000 ₫</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Phí vận chuyển</span>
                    <span className="font-medium text-gray-900">Miễn phí</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Thuế VAT</span>
                    <span className="font-medium text-gray-900">1.074.000 ₫</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="font-bold text-gray-900 text-lg">Tổng cộng</span>
                  <span className="text-2xl font-bold text-cyan-400">11.814.000 ₫</span>
                </div>

                <button className="w-full bg-cyan-400 hover:bg-cyan-500 text-white font-bold py-3.5 rounded-lg transition mb-4">
                  Tiến hành thanh toán
                </button>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-green-500"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>Thanh toán an toàn & Bảo mật</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-blue-500"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
                    <span>Giao hàng nhanh toàn quốc</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Chúng tôi chấp nhận</p>
                <div className="flex gap-2">
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-xs font-bold text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>
                  </div>
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-xs font-bold text-blue-800">
                    VISA
                  </div>
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-xs font-bold text-red-600">
                    MC
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
      
      {/* Thêm style để ẩn thanh cuộn ngang mặc định cho phần cross-sell */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}