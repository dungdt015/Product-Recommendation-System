'use client';

import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, Heart, ShoppingBag, Sparkles, SlidersHorizontal, 
  ChevronDown, Star, ArrowRight, Hexagon 
} from 'lucide-react';

// ==========================================
// 1. MOCK DATA: DỮ LIỆU SẢN PHẨM & AI PICKS
// ==========================================
const MOCK_AI_PICKS = [
  {
    id: 'ai-1',
    name: 'Air Max Pulse Roam',
    reason: 'Dựa trên phong cách Minimalism của bạn',
    price: '$170',
    image: '/images/ai-1.jpg'
  },
  {
    id: 'ai-2',
    name: 'Ultraboost Light',
    reason: 'Dựa trên tìm kiếm gần đây nhất của bạn',
    price: '$190',
    image: '/images/ai-2.jpg'
  },
  {
    id: 'ai-3',
    name: '2002R Protection Pack',
    reason: 'Thường được mua cùng với áo hoodie bạn đã xem',
    price: '$160',
    image: '/images/ai-3.jpg'
  }
];

const MOCK_PRODUCTS = [
  { id: 1, brand: 'NIKE', name: 'Dunk Low Retro', rating: 4.8, price: '$115', image: '/images/prod1.jpg' },
  { id: 2, brand: 'ADIDAS', name: 'Forum Low Classic', rating: 4.2, price: '$100', image: '/images/prod2.jpg' },
  { id: 3, brand: 'REEBOK', name: 'Classic Leather', rating: 4.4, price: '$85', image: '/images/prod3.jpg' },
  { id: 4, brand: 'VANS', name: 'Old Skool Core Classics', rating: 4.6, price: '$70', image: '/images/prod4.jpg' },
  { id: 5, brand: 'CONVERSE', name: 'All Star Chuck Taylor', rating: 4.4, price: '$65', image: '/images/prod5.jpg' },
  { id: 6, brand: 'PUMA', name: 'RS-X Efekt PRM', rating: 4.1, price: '$120', image: '/images/prod6.jpg' },
  { id: 7, brand: 'NEW BALANCE', name: '990v6 Made in USA', rating: 4.9, price: '$200', image: '/images/prod7.jpg' },
  { id: 8, brand: 'ADIDAS', name: 'Samba OG Shoes', rating: 4.8, price: '$100', image: '/images/prod8.jpg' },
];

// ==========================================
// 2. COMPONENTS TÁI SỬ DỤNG
// ==========================================

// Thẻ sản phẩm Gợi ý (AI Pick Card)
const AIPickCard = ({ data }: { data: typeof MOCK_AI_PICKS[0] }) => (
  <div className="bg-white rounded-2xl p-3 shadow-sm hover:shadow-lg transition-all border border-gray-100 min-w-[240px] flex-1 group">
    <div className="relative bg-gray-100 rounded-xl aspect-[4/3] mb-4 overflow-hidden">
      {/* Badge AI */}
      <div className="absolute top-2 left-2 bg-[#00c8f8] text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 z-10 shadow-sm">
        <Sparkles className="w-3 h-3" /> AI PICK
      </div>
      <div 
        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500 bg-zinc-200" 
        style={{ backgroundImage: `url(${data.image})` }} 
      />
    </div>
    <h3 className="font-bold text-gray-900 text-sm mb-1">{data.name}</h3>
    {/* Tag thể hiện lý do gợi ý */}
    <p className="text-xs text-gray-500 mb-4 italic leading-relaxed line-clamp-2">
      {data.reason}
    </p>
    <div className="flex items-center justify-between mt-auto">
      <span className="font-black text-[#00c8f8] text-lg">{data.price}</span>
      <Button className="h-8 bg-[#00c8f8] hover:bg-[#00b0db] text-white text-xs px-4 rounded-lg font-bold shadow-md shadow-[#00c8f8]/20">
        <ShoppingBag className="w-3 h-3 mr-1.5" /> Thêm
      </Button>
    </div>
  </div>
);

// Thẻ sản phẩm thông thường
const ProductCard = ({ data }: { data: typeof MOCK_PRODUCTS[0] }) => (
  <div className="bg-white rounded-2xl p-0 hover:shadow-lg transition-shadow overflow-hidden border border-gray-100 group cursor-pointer flex flex-col">
    <div className="bg-gray-100 aspect-square overflow-hidden relative">
       <div 
          className="w-full h-full bg-zinc-200 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" 
          style={{ backgroundImage: `url(${data.image})` }} 
        />
    </div>
    <div className="p-4 flex flex-col flex-1">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{data.brand}</span>
      <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-1">{data.name}</h3>
      <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4 mt-auto">
        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        <span className="font-semibold text-gray-700">{data.rating}</span>
      </div>
      <div className="flex items-center justify-between border-t border-gray-100 pt-3">
        <span className="font-bold text-gray-900 text-base">{data.price}</span>
        <Button variant="outline" className="h-8 text-xs px-3 rounded-full font-bold border-gray-200 text-gray-600 hover:border-[#00c8f8] hover:text-[#00c8f8]">
          Chi tiết
        </Button>
      </div>
    </div>
  </div>
);

// ==========================================
// 3. MAIN PAGE: DANH SÁCH SẢN PHẨM GỢI Ý
// ==========================================
export default function RecommendationsPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-900" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#00c8f8] rounded-lg flex items-center justify-center text-white">
              <Hexagon className="w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight text-[#00c8f8]">LUXEFOOT</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 font-bold text-sm">
            <Link href="#" className="text-[#00c8f8] border-b-2 border-[#00c8f8] py-7">Khám phá</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Nam</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Nữ</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Bộ sưu tập</Link>
          </nav>

          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Sneakers" 
              className="w-full pl-10 bg-gray-50 border-transparent focus-visible:ring-[#00c8f8] rounded-full h-10 font-medium"
            />
          </div>

          <div className="flex items-center gap-5">
            <button className="text-gray-600 hover:text-[#00c8f8] transition-colors"><Heart className="w-5 h-5" /></button>
            <button className="text-gray-600 hover:text-[#00c8f8] transition-colors"><ShoppingBag className="w-5 h-5" /></button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-bold text-gray-900">An Nguyễn</div>
                <div className="text-[10px] text-gray-500 font-medium">Thành viên Premium</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-zinc-200 overflow-hidden ring-2 ring-transparent hover:ring-[#00c8f8] transition-all cursor-pointer">
                <div className="w-full h-full bg-cover" style={{ backgroundImage: 'url("https://i.pravatar.cc/150?img=11")' }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CONTAINER CHÍNH */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8">
        
        {/* ==========================================
            HERO BANNER: AI PICKS (FULL WIDTH)
            ========================================== */}
        <section className="bg-gradient-to-r from-[#f0fcff] to-white rounded-[2rem] p-8 lg:p-12 mb-12 flex flex-col lg:flex-row items-center gap-10 border border-[#e0f8ff] shadow-sm">
          
          {/* Thông tin cá nhân hóa */}
          <div className="w-full lg:w-1/3">
            <div className="flex items-center gap-1.5 text-[#00c8f8] font-black text-[11px] tracking-wider uppercase mb-4">
              <Sparkles className="w-4 h-4" /> Cá nhân hóa bởi AI
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
              Top Picks for <br/>
              <span className="text-[#00c8f8] italic font-serif font-bold">Your Style</span>
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed mb-8 font-medium">
              Dựa trên sở thích gần đây và phong cách "Modern Techwear" của bạn, chúng tôi đã chọn lọc ra 3 đôi giày hoàn hảo nhất.
            </p>
            <div className="flex items-center gap-5">
              <Button className="bg-[#00c8f8] hover:bg-[#00b0db] text-white rounded-full px-7 h-12 font-bold shadow-lg shadow-[#00c8f8]/30 transition-all">
                Xem tất cả gợi ý <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" style={{ backgroundImage: 'url("https://i.pravatar.cc/150?img=12")' }} />
                  <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" style={{ backgroundImage: 'url("https://i.pravatar.cc/150?img=32")' }} />
                  <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" style={{ backgroundImage: 'url("https://i.pravatar.cc/150?img=68")' }} />
                </div>
                Cùng phong cách
              </div>
            </div>
          </div>

          {/* Danh sách thẻ AI Picks */}
          <div className="w-full lg:w-2/3 flex flex-col sm:flex-row gap-5 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
            {MOCK_AI_PICKS.map((pick) => (
              <AIPickCard key={pick.id} data={pick} />
            ))}
          </div>
        </section>

        {/* ==========================================
            LAYOUT 2 CỘT: BỘ LỌC & DANH SÁCH SẢN PHẨM
            ========================================== */}
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* CỘT TRÁI: SIDEBAR LỌC */}
          <aside className="w-full lg:w-64 shrink-0 space-y-8">
            <div className="flex items-center gap-2 font-bold text-lg text-gray-900 border-b border-gray-100 pb-4">
              <SlidersHorizontal className="w-5 h-5 text-[#00c8f8]" /> Bộ lọc
            </div>

            {/* Thương hiệu */}
            <div className="space-y-4">
              <div className="flex justify-between items-center font-bold text-sm">
                Thương hiệu <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="space-y-3.5">
                {['Nike', 'Adidas', 'New Balance', 'Jordan', 'Puma'].map((brand) => (
                  <div key={brand} className="flex items-center gap-3">
                    <Checkbox id={brand} className="border-gray-300 text-[#00c8f8] data-[state=checked]:bg-[#00c8f8] data-[state=checked]:border-[#00c8f8] rounded" />
                    <label htmlFor={brand} className="text-sm text-gray-600 font-medium cursor-pointer select-none">{brand}</label>
                  </div>
                ))}
              </div>
            </div>

            {/* Khoảng giá */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center font-bold text-sm">
                Khoảng giá <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="h-1 w-full bg-gray-200 rounded-full mt-4">
                <div className="h-full bg-[#00c8f8] w-2/3 rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#00c8f8] rounded-full shadow cursor-pointer" />
                </div>
              </div>
              <div className="flex items-center gap-4 mt-5">
                <div className="flex-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase mb-1 block">Từ</label>
                  <Input defaultValue="$100" className="h-10 text-sm font-medium border-gray-200" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase mb-1 block">Đến</label>
                  <Input defaultValue="$500" className="h-10 text-sm font-medium border-gray-200" />
                </div>
              </div>
            </div>

            {/* Kích thước */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center font-bold text-sm">
                Kích thước (US) <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'].map((size) => (
                  <button 
                    key={size} 
                    className={`h-9 text-xs font-bold rounded-lg border transition-all ${size === '9' ? 'bg-[#00c8f8] border-[#00c8f8] text-white shadow-md shadow-[#00c8f8]/20' : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Banner Chế độ AI */}
            <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 mt-6">
              <div className="flex items-center gap-2 text-purple-600 font-black text-[11px] uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" /> Chế độ AI
              </div>
              <p className="text-xs text-purple-800/80 font-medium leading-relaxed">
                AI đang cá nhân hóa kết quả dựa trên sở thích giày chạy bộ và màu sắc trung tính của bạn.
              </p>
            </div>
          </aside>

          {/* CỘT PHẢI: LƯỚI SẢN PHẨM THÔNG THƯỜNG */}
          <div className="flex-1">
            
            {/* Header Kết quả */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-black text-gray-900">
                  Kết quả cho <span className="text-[#00c8f8]">"Sneakers"</span>
                </h2>
                <p className="text-sm text-gray-500 font-medium mt-1">Hiển thị 8 trong số 1,240 sản phẩm được tìm thấy</p>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-500 font-medium">Sắp xếp theo:</span>
                <Button variant="outline" className="h-10 border-gray-200 font-bold text-gray-700">
                  Mới nhất <ChevronDown className="w-4 h-4 ml-2 text-gray-400" />
                </Button>
              </div>
            </div>

            {/* Lưới Sản phẩm */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {MOCK_PRODUCTS.map((prod) => (
                <ProductCard key={prod.id} data={prod} />
              ))}
            </div>

            {/* Nút Tải thêm */}
            <div className="mt-14 flex flex-col items-center justify-center">
              <Button variant="outline" className="rounded-full px-10 h-12 font-bold text-gray-700 border-gray-300 hover:border-[#00c8f8] hover:text-[#00c8f8] transition-colors">
                Tải thêm sản phẩm
              </Button>
              <div className="mt-5 w-40 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#00c8f8] w-1/4 rounded-full" />
              </div>
              <p className="text-xs font-medium text-gray-400 mt-3">Đang hiển thị 8 của 1,240</p>
            </div>

          </div>
        </div>
      </main>
      
      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-100 mt-20 py-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 text-center text-xs font-medium text-gray-400">
          © 2024 LUXEFOOT Platform. Tất cả quyền được bảo lưu.
        </div>
      </footer>
    </div>
  );
}