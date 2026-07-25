import React from 'react';

export default function WishlistPage() {
  // Mock data cho danh sách sản phẩm yêu thích
  const wishlistItems = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max - 256GB Titanium Tự Nhiên',
      price: '34.990.000₫',
      status: 'Còn hàng',
      image: 'https://placehold.co/400x300/e2e8f0/64748b?text=iPhone+15+Pro+Max'
    },
    {
      id: 2,
      name: 'Tai nghe Sony WH-1000XM5 Chống ồn Đỉnh cao',
      price: '7.490.000₫',
      status: 'Còn hàng',
      image: 'https://placehold.co/400x300/e2e8f0/64748b?text=Sony+WH-1000XM5'
    },
    {
      id: 3,
      name: 'MacBook Air M2 13 inch - 8GB RAM / 256GB SSD',
      price: '26.890.000₫',
      status: 'Còn hàng',
      image: 'https://placehold.co/400x300/e2e8f0/64748b?text=MacBook+Air+M2'
    },
    {
      id: 4,
      name: 'Bàn phím cơ Keychron Q1 Knob Version - Blue Switch',
      price: '4.250.000₫',
      status: 'Còn hàng',
      image: 'https://placehold.co/400x300/e2e8f0/64748b?text=Keychron+Q1'
    },
    {
      id: 5,
      name: 'Chuột không dây Logitech MX Master 3S Graphite',
      price: '2.490.000₫',
      status: 'Còn hàng',
      image: 'https://placehold.co/400x300/e2e8f0/64748b?text=MX+Master+3S'
    },
    {
      id: 6,
      name: 'Màn hình Dell UltraSharp U2723QE 27" 4K IPS Black',
      price: '14.500.000₫',
      status: 'Còn hàng',
      image: 'https://placehold.co/400x300/e2e8f0/64748b?text=Dell+UltraSharp'
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-gray-800">
      <div className="container mx-auto px-4 py-10 max-w-7xl">
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* LEFT COLUMN: Sidebar Navigation (1/4) */}
          <div className="w-full md:w-1/4 lg:w-1/5">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
              
              {/* User Profile */}
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                  <img src="https://placehold.co/100x100/e2e8f0/64748b?text=User" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 leading-tight">Nguyễn Văn A</h3>
                  <p className="text-xs text-yellow-500 font-medium mt-1">Khách hàng Vàng</p>
                </div>
              </div>

              {/* Navigation Menu */}
              <nav className="flex flex-col gap-2">
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:bg-gray-50 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                  Thông tin cá nhân
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:bg-gray-50 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
                  Đơn hàng của tôi
                </a>
                {/* Active state for Wishlist */}
                <a href="#" className="flex items-center justify-between px-4 py-3 text-sm font-medium bg-cyan-400 text-white rounded-xl shadow-md shadow-cyan-200 transition">
                  <div className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                    Danh sách mong muốn
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:bg-gray-50 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Cài đặt tài khoản
                </a>
              </nav>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-500 rounded-xl hover:bg-red-50 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" /></svg>
                  Đăng xuất
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Wishlist Items (3/4) */}
          <div className="w-full md:w-3/4 lg:w-4/5">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Danh sách mong muốn của tôi</h1>
                <p className="text-sm text-gray-500">Bạn đang lưu trữ {wishlistItems.length} sản phẩm trong danh sách này.</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" /></svg>
                Sắp xếp
              </button>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col hover:shadow-lg transition-shadow duration-300">
                  
                  {/* Product Image */}
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-gray-50 mb-4">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {/* Active Heart Icon */}
                    <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-red-500 shadow-sm hover:scale-110 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" /></svg>
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 mb-2 flex-1">
                      {item.name}
                    </h3>
                    <div className="mb-3">
                      <p className="text-lg font-bold text-gray-900 mb-1">{item.price}</p>
                      <span className="inline-block border border-gray-200 text-gray-600 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                        {item.status}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-auto pt-2">
                      <button className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-white font-medium py-2.5 rounded-lg text-sm transition flex justify-center items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" /></svg>
                        Thêm vào giỏ
                      </button>
                      <button className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}