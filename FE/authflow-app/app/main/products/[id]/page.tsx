import React from 'react';
// Import component ProductReviews. 
// Nếu Next.js báo lỗi không nhận '@', bạn có thể sửa thành đường dẫn tương đối, ví dụ: '../../../../components/features/storefront/ProductReviews'
import ProductReviews from '@/components/features/storefront/ProductReviews';

export default function ProductDetailPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4 text-sm text-gray-500">
        Trang chủ &gt; Âm thanh &gt; Tai nghe Over-ear &gt; <span className="font-semibold text-gray-900">Beats Studio Pro</span>
      </div>

      {/* Main Product Section */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left Column: Images */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="w-full aspect-square bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
              {/* Replace src with actual image */}
              <img 
                src="https://placehold.co/800x800/e2e8f0/64748b?text=Beats+Studio+Pro" 
                alt="Beats Studio Pro" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((item, index) => (
                <div 
                  key={index} 
                  className={`aspect-square rounded-lg border-2 cursor-pointer overflow-hidden ${index === 0 ? 'border-cyan-400' : 'border-transparent'}`}
                >
                  <img 
                    src={`https://placehold.co/200x200/e2e8f0/64748b?text=Thumb+${item}`} 
                    alt={`Thumbnail ${item}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Product Info */}
          <div className="flex flex-col gap-6">
            
            {/* Header Info */}
            <div>
              <div className="flex justify-between items-start">
                <span className="inline-block px-3 py-1 bg-gray-100 text-xs font-semibold rounded-full mb-3">
                  Mới nhất 2024
                </span>
                <button className="p-2 bg-gray-50 rounded-full hover:bg-gray-200 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
                  </svg>
                </button>
              </div>
              
              <h1 className="text-3xl font-bold mb-2">Beats Studio Pro - Black</h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-cyan-400">
                  {/* Stars */}
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-500">(128 đánh giá)</span>
              </div>

              <div className="flex items-end gap-3">
                <span className="text-3xl font-bold text-gray-900">8.990.000₫</span>
                <span className="text-lg text-gray-400 line-through mb-1">10.500.000₫</span>
                <span className="text-xs font-bold text-red-500 bg-red-100 px-2 py-1 rounded-full mb-1">-15%</span>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Trải nghiệm âm thanh trung thực nhất với tai nghe chống ồn chủ động Beats Studio Pro. Sở hữu thời lượng pin lên đến 40 giờ và công nghệ âm thanh không gian (Spatial Audio).
            </p>

            {/* Colors */}
            <div>
              <p className="text-sm font-semibold mb-3">Màu sắc: <span className="font-normal">Đen Nhám</span></p>
              <div className="flex gap-3">
                <button className="w-8 h-8 rounded-full bg-black ring-2 ring-offset-2 ring-gray-800"></button>
                <button className="w-8 h-8 rounded-full bg-gray-100 border border-gray-300"></button>
                <button className="w-8 h-8 rounded-full bg-blue-900 border border-gray-300"></button>
                <button className="w-8 h-8 rounded-full bg-yellow-100 border border-gray-300"></button>
              </div>
            </div>

            {/* Versions */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm font-semibold">Phiên bản</p>
                <a href="#" className="text-xs text-cyan-500 hover:underline">Bảng so sánh</a>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button className="py-2 rounded-lg border-2 border-cyan-400 bg-cyan-400 text-white font-medium">Tiêu chuẩn</button>
                <button className="py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50">Pro Max</button>
                <button className="py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50">Mini</button>
              </div>
            </div>

            {/* Quantity and Actions */}
            <div>
              <p className="text-sm font-semibold mb-3">Số lượng</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden h-12">
                  <button className="px-4 text-gray-500 hover:bg-gray-100 h-full transition">-</button>
                  <input type="text" value="1" readOnly className="w-12 text-center h-full outline-none" />
                  <button className="px-4 text-gray-500 hover:bg-gray-100 h-full transition">+</button>
                </div>
                <button className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-white font-bold rounded-lg h-12 flex items-center justify-center gap-2 transition shadow-lg shadow-cyan-200">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  Thêm vào giỏ hàng
                </button>
                <button className="h-12 w-12 border border-gray-300 rounded-lg flex items-center justify-center text-gray-500 hover:text-red-500 hover:border-red-500 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Policies */}
            <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-gray-200 mt-2">
              <div className="flex flex-col items-center justify-center text-center p-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cyan-500 mb-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <span className="text-xs font-medium">BẢO HÀNH 12 THÁNG</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-2 border-l border-r border-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cyan-500 mb-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
                <span className="text-xs font-medium">MIỄN PHÍ VẬN CHUYỂN</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cyan-500 mb-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
                <span className="text-xs font-medium">30 NGÀY ĐỔI TRẢ</span>
              </div>
            </div>

            {/* Accordions (Preview list as shown in image) */}
            <div className="flex flex-col gap-3">
              <div className="border-b border-gray-200 pb-3">
                <div className="flex justify-between items-center font-semibold mb-4 cursor-pointer">
                  <span>Thông số kỹ thuật</span>
                  <span>-</span>
                </div>
                <ul className="text-sm text-gray-600 space-y-3">
                  <li className="flex justify-between"><span>Kết nối</span> <span className="font-medium text-gray-900">Bluetooth 5.3, USB-C, 3.5mm</span></li>
                  <li className="flex justify-between"><span>Thời gian pin</span> <span className="font-medium text-gray-900">Lên đến 40 giờ</span></li>
                  <li className="flex justify-between"><span>Chống ồn</span> <span className="font-medium text-gray-900">ANC & Transparency Mode</span></li>
                  <li className="flex justify-between"><span>Trọng lượng</span> <span className="font-medium text-gray-900">260g</span></li>
                </ul>
              </div>
              <div className="border-b border-gray-200 pb-3">
                <div className="flex justify-between items-center font-semibold cursor-pointer">
                  <span>Vận chuyển & Đổi trả</span>
                  <span>+</span>
                </div>
              </div>
              <div className="border-b border-gray-200 pb-3">
                <div className="flex justify-between items-center font-semibold cursor-pointer">
                  <span>Đánh giá khách hàng</span>
                  <span>+</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Full-width Technical Specifications Section */}
      <div className="w-full bg-gray-50 py-16 mt-10 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Thông số kỹ thuật chi tiết</h2>
          <div className="max-w-3xl mx-auto bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100">
            <table className="w-full text-left text-sm text-gray-700">
              <tbody>
                <tr className="border-b border-gray-100">
                  <th className="py-4 px-6 font-medium bg-gray-50 w-1/3">Hãng sản xuất</th>
                  <td className="py-4 px-6">Beats (Apple)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-4 px-6 font-medium bg-gray-50">Loại tai nghe</th>
                  <td className="py-4 px-6">Over-ear (Chụp tai)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-4 px-6 font-medium bg-gray-50">Công nghệ âm thanh</th>
                  <td className="py-4 px-6">Spatial Audio với theo dõi đầu động, Chống ồn chủ động (ANC), Xuyên âm (Transparency)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-4 px-6 font-medium bg-gray-50">Thời lượng pin</th>
                  <td className="py-4 px-6">Lên đến 40 giờ (tắt ANC/Xuyên âm), 24 giờ (bật ANC/Xuyên âm)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-4 px-6 font-medium bg-gray-50">Cổng sạc & Kết nối</th>
                  <td className="py-4 px-6">USB-C (Audio & Charge), 3.5mm analog, Class 1 Bluetooth®</td>
                </tr>
                <tr>
                  <th className="py-4 px-6 font-medium bg-gray-50">Kích thước & Trọng lượng</th>
                  <td className="py-4 px-6">Cao 18.1 cm - Nặng 260g</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- PHẦN THÊM MỚI: ĐÁNH GIÁ KHÁCH HÀNG --- */}
      <div className="container mx-auto px-4 py-16">
        <ProductReviews />
      </div>

    </div>
  );
}