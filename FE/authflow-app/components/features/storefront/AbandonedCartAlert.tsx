import React from 'react';

export default function AbandonedCartAlert() {
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden font-sans text-gray-800 relative">
      
      {/* Nút Đóng (Tùy chọn cho Modal) */}
      <button className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 rounded-full transition">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="p-8 pb-6 flex flex-col items-center text-center">
        
        {/* Brand Header */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-6 h-6 rounded bg-cyan-100 flex items-center justify-center text-cyan-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
          <span className="font-black text-cyan-400 tracking-wider text-sm">LUXE ESSENTIALS</span>
        </div>

        {/* Headlines */}
        <h2 className="text-[26px] leading-tight font-black uppercase text-gray-900 mb-1">
          BẠN ĐÃ BỎ QUÊN
          <br />
          <span className="text-cyan-400">ĐIỀU TUYỆT VỜI NÀY!</span>
        </h2>
        <p className="text-sm text-gray-500 px-4 mt-2 mb-6">
          Chúng tôi vẫn đang giữ sản phẩm yêu thích của bạn trong giỏ hàng. Đừng để nó vụt mất nhé!
        </p>

        {/* Main Product Card */}
        <div className="w-full border border-gray-100 rounded-2xl overflow-hidden shadow-sm mb-6">
          <div className="relative w-full aspect-square bg-gray-900 flex items-center justify-center overflow-hidden">
            {/* Thay src bằng ảnh thật */}
            <img 
              src="https://placehold.co/400x400/1a1a1a/ffffff?text=Headphone" 
              alt="Premium Noise-Cancelling" 
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
              Bán chạy
            </div>
          </div>
          <div className="p-4 bg-white">
            <h3 className="font-bold text-gray-900 text-[15px] leading-snug mb-2">
              Tai Nghe Không Dây Premium Noise-Cancelling v2
            </h3>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-xl font-bold text-cyan-400">4.250.000₫</span>
              <span className="text-xs text-gray-400 line-through">5.000.000₫</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <div className="flex text-yellow-400">
                {[1,2,3,4].map(i => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" /></svg>
                ))}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
              </div>
              <span className="text-[10px] text-gray-400 font-medium">(128 đánh giá)</span>
            </div>
          </div>
        </div>

      </div>

      {/* Promo Section (Full Width Background) */}
      <div className="bg-orange-50/70 border-y border-orange-100 py-4 px-8 text-center flex flex-col items-center">
        <p className="text-[10px] font-bold text-orange-800/60 uppercase tracking-widest mb-1.5">
          ƯU ĐÃI GIỚI HẠN DÀNH CHO BẠN
        </p>
        <div className="flex items-center justify-center gap-2 text-base font-bold text-gray-900">
          Giảm 10% với mã:
          <span className="bg-[#f2a65a] text-orange-950 px-3 py-1 rounded-full text-sm">
            COMEBACK
          </span>
        </div>
        <p className="text-[9px] text-gray-400 italic mt-2">
          * Áp dụng cho đơn hàng hiện tại của bạn
        </p>
      </div>

      <div className="p-8 pt-6 flex flex-col items-center text-center">
        {/* Call To Action */}
        <button className="w-full bg-cyan-400 hover:bg-cyan-500 text-white font-bold text-base py-3.5 rounded-full flex items-center justify-center gap-2 transition shadow-lg shadow-cyan-200 mb-3">
          Quay lại Thanh toán ngay
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
        
        <p className="flex items-center justify-center gap-1.5 text-xs text-yellow-600 font-medium mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-500"><path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" /></svg>
          Chỉ còn 2 sản phẩm cuối cùng trong kho
        </p>

        {/* Cross-Sell Section */}
        <div className="w-full bg-gray-50 rounded-2xl p-5 border border-gray-100 mb-8">
          <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">
            Có thể bạn cũng quan tâm
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center">
              <div className="w-full aspect-square bg-white rounded-xl mb-2 border border-gray-100 overflow-hidden flex items-center justify-center p-2">
                <img src="https://placehold.co/150x150/e2e8f0/64748b?text=Watch" alt="SmartWatch Pro" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <h5 className="text-[10px] font-bold text-gray-900 leading-tight mb-0.5 line-clamp-1">Đồng hồ SmartWatch Pro</h5>
              <p className="text-[10px] font-bold text-cyan-400">2.500.000₫</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-full aspect-square bg-white rounded-xl mb-2 border border-gray-100 overflow-hidden flex items-center justify-center p-2">
                <img src="https://placehold.co/150x150/e2e8f0/64748b?text=Glasses" alt="Aviator Classic" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <h5 className="text-[10px] font-bold text-gray-900 leading-tight mb-0.5 line-clamp-1">Kính mát Aviator Classic</h5>
              <p className="text-[10px] font-bold text-cyan-400">1.200.000₫</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="w-full border-gray-100 mb-6" />

        {/* Footer Features & Legal */}
        <div className="flex items-center justify-center gap-8 mb-6">
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-8 h-8 rounded-full bg-cyan-50 text-cyan-500 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
            </div>
            <span className="text-[10px] font-bold text-gray-700">Giao hàng nhanh</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-8 h-8 rounded-full bg-cyan-50 text-cyan-500 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
            </div>
            <span className="text-[10px] font-bold text-gray-700">Bảo mật thanh toán</span>
          </div>
        </div>

        <p className="text-[10px] text-gray-400 mb-3 px-4">
          Bạn nhận được thông báo này vì bạn đã để lại sản phẩm trong giỏ hàng tại cửa hàng của chúng tôi.
        </p>
        
        <div className="flex items-center justify-center gap-3 text-[10px] text-cyan-500 font-medium mb-2">
          <a href="#" className="hover:underline">Chính sách bảo mật</a>
          <span className="text-gray-300">•</span>
          <a href="#" className="hover:underline">Điều khoản dịch vụ</a>
          <span className="text-gray-300">•</span>
          <a href="#" className="hover:underline">Hủy đăng ký</a>
        </div>
        
        <p className="text-[9px] text-gray-400 uppercase">
          © 2024 LUXE ESSENTIALS. TOÀN BỘ QUYỀN ĐƯỢC BẢO LƯU.
        </p>
      </div>

    </div>
  );
}