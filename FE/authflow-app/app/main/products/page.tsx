'use client';

import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, Menu, ShoppingBag, Star, ChevronLeft, ChevronRight, Hexagon
} from 'lucide-react';

// ==========================================
// 1. MOCK DATA: DỮ LIỆU SẢN PHẨM MẪU
// ==========================================
const MOCK_PRODUCTS = [
  {
    id: 1,
    brand: "NIKE",
    name: "Giày Sneaker Air Force 1 '07",
    rating: 5,
    reviews: 128,
    currentPrice: "2.950.000₫",
    originalPrice: "3.500.000₫",
    badgeTop: "MỚI",
    badgeBottom: "-16%",
    image: "/images/prod1.jpg"
  },
  {
    id: 2,
    brand: "FEAR OF GOD",
    name: "Áo Hoodie Essentials",
    rating: 4.5,
    reviews: 85,
    currentPrice: "4.200.000₫",
    image: "/images/prod2.jpg"
  },
  {
    id: 3,
    brand: "LEVI'S",
    name: "Quần Jeans Slim Fit",
    rating: 4.5,
    reviews: 210,
    currentPrice: "1.850.000₫",
    originalPrice: "2.200.000₫",
    badgeBottom: "-16%",
    image: "/images/prod3.jpg"
  },
  {
    id: 4,
    brand: "GUCCI",
    name: "Túi Đeo Chéo Mini Leather",
    rating: 5,
    reviews: 42,
    currentPrice: "15.600.000₫",
    badgeTop: "MỚI",
    image: "/images/prod4.jpg"
  },
  {
    id: 5,
    brand: "UNIQLO",
    name: "Áo Thun Cotton Basic",
    rating: 4,
    reviews: 540,
    currentPrice: "350.000₫",
    image: "/images/prod5.jpg"
  },
  {
    id: 6,
    brand: "RAY-BAN",
    name: "Kính Râm Wayfarer Classic",
    rating: 5,
    reviews: 95,
    currentPrice: "3.800.000₫",
    originalPrice: "4.500.000₫",
    badgeBottom: "-16%",
    image: "/images/prod6.jpg"
  },
  {
    id: 7,
    brand: "CASIO",
    name: "Đồng Hồ Thể Thao",
    rating: 4.5,
    reviews: 150,
    currentPrice: "2.450.000₫",
    image: "/images/prod7.jpg"
  },
  {
    id: 8,
    brand: "ADIDAS",
    name: "Giày Chạy Bộ Ultraboost",
    rating: 5,
    reviews: 322,
    currentPrice: "4.500.000₫",
    originalPrice: "5.200.000₫",
    badgeTop: "MỚI",
    badgeBottom: "-13%",
    image: "/images/prod8.jpg"
  }
];

// ==========================================
// 2. COMPONENT TÁI SỬ DỤNG: THẺ SẢN PHẨM
// ==========================================
interface ProductCardProps {
  product: typeof MOCK_PRODUCTS[0];
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group flex flex-col cursor-pointer">
      <div className="relative bg-[#f5f5f5] aspect-[4/5] rounded-2xl overflow-hidden mb-4 border border-gray-100">
        {/* Badge Top (VD: MỚI) */}
        {product.badgeTop && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm">
              {product.badgeTop}
            </span>
          </div>
        )}
        
        {/* Badge Bottom (VD: -16%) */}
        {product.badgeBottom && (
          <div className="absolute bottom-3 left-3 z-10">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm">
              {product.badgeBottom}
            </span>
          </div>
        )}
        
        {/* Image Placeholder */}
        <div 
          className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500 bg-zinc-200" 
          style={{ backgroundImage: `url(${product.image})` }} 
        />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 px-1">
        <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{product.brand}</span>
        <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{product.name}</h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-400 font-medium">({product.reviews})</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2 mt-auto pt-1">
          <span className="font-bold text-gray-900 text-sm">{product.currentPrice}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through font-medium">{product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. MAIN PAGE: DANH SÁCH SẢN PHẨM
// ==========================================
export default function ProductListPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* HEADER */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-md z-50">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-2 text-blue-500 hover:opacity-80 transition-opacity">
            <Hexagon className="w-8 h-8 fill-current" />
            <span className="font-bold text-2xl tracking-tight text-gray-900">LUMINA</span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-2xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <Input 
              placeholder="Tìm kiếm sản phẩm, thương hiệu hoặc xu hướng mới..." 
              className="w-full pl-12 bg-gray-50 border-transparent focus-visible:ring-blue-500 rounded-full h-11 text-sm shadow-sm"
            />
          </div>

          <div className="flex items-center gap-5">
            <button className="text-gray-600 hover:text-blue-500 transition-colors hidden sm:block"><Menu className="w-5 h-5" /></button>
            <button className="text-gray-600 hover:text-blue-500 transition-colors"><ShoppingBag className="w-5 h-5" /></button>
            <div className="w-9 h-9 rounded-full bg-zinc-200 overflow-hidden cursor-pointer ring-2 ring-transparent hover:ring-blue-500 transition-all">
              <div className="w-full h-full bg-cover" style={{ backgroundImage: 'url("https://i.pravatar.cc/150?img=32")' }} />
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-[1300px] mx-auto px-4 sm:px-6 py-10">
        
        {/* Tiêu đề trang */}
        <div className="mb-10 lg:pl-64">
          <div className="flex flex-wrap items-end gap-3 mb-3">
            <h1 className="text-3xl font-black uppercase tracking-tight text-gray-900">KẾT QUẢ TÌM KIẾM</h1>
            <span className="text-sm text-gray-500 font-medium pb-1">8 sản phẩm được tìm thấy</span>
          </div>
          <p className="text-gray-500 text-sm max-w-3xl leading-relaxed">
            Khám phá bộ sưu tập thời trang mới nhất với các thương hiệu hàng đầu thế giới. Ưu đãi độc quyền chỉ có tại Lumina.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* SIDEBAR LỌC */}
          <aside className="w-full lg:w-56 shrink-0 space-y-10">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h2 className="font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
                BỘ LỌC
              </h2>
              <button className="text-[11px] font-semibold text-gray-400 hover:text-red-500 transition-colors uppercase">
                Xóa tất cả
              </button>
            </div>

            {/* Khoảng giá */}
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-900">KHOẢNG GIÁ</h3>
              <div className="relative pt-2 pb-4">
                <div className="h-1 w-full bg-gray-200 rounded-full">
                  <div className="absolute h-1 bg-blue-500 rounded-full w-2/3 left-0" />
                </div>
                <div className="absolute top-0.5 left-2/3 -ml-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full shadow cursor-pointer hover:scale-110 transition-transform" />
                <div className="absolute top-0.5 left-0 w-4 h-4 bg-white border-2 border-blue-500 rounded-full shadow cursor-pointer hover:scale-110 transition-transform" />
              </div>
              <div className="flex items-center gap-2">
                <Input defaultValue="500.000₫" className="h-9 text-xs text-center border-gray-200 font-medium px-2" />
                <span className="text-gray-300">-</span>
                <Input defaultValue="10.000.000₫" className="h-9 text-xs text-center border-gray-200 font-medium px-2" />
              </div>
            </div>

            {/* Thương hiệu */}
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-900">THƯƠNG HIỆU</h3>
              <div className="space-y-3.5">
                {['Nike', 'Adidas', 'Puma', 'Reebok', 'New Balance', "Levi's", 'Gucci'].map((brand) => (
                  <div key={brand} className="flex items-center gap-3">
                    <Checkbox id={brand} className="border-gray-300 text-blue-500 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 w-4.5 h-4.5 rounded-[4px]" />
                    <label htmlFor={brand} className="text-sm text-gray-600 font-medium cursor-pointer hover:text-gray-900 select-none">{brand}</label>
                  </div>
                ))}
              </div>
            </div>

            {/* Kích thước */}
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-900">KÍCH THƯỚC</h3>
              <div className="grid grid-cols-4 gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '39', '40', '41', '42'].map((size) => (
                  <button 
                    key={size} 
                    className={`h-9 text-[11px] font-bold rounded-md border transition-colors ${
                      size === 'M' 
                        ? 'bg-blue-500 border-blue-500 text-white shadow-md shadow-blue-500/20' 
                        : 'border-transparent text-gray-600 hover:border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Màu sắc */}
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-900">MÀU SẮC</h3>
              <div className="flex flex-wrap gap-3">
                {['#000000', '#ffffff', '#ef4444', '#3b82f6', '#22c55e', '#eab308'].map((color, idx) => (
                  <button 
                    key={color} 
                    className={`w-7 h-7 rounded-full border ring-offset-2 hover:ring-2 ring-gray-300 transition-all shadow-sm ${idx === 1 ? 'border-gray-300' : 'border-transparent'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* DANH SÁCH SẢN PHẨM */}
          <div className="flex-1">
            
            {/* Thanh công cụ (Sắp xếp) */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-4 border-b border-gray-100 gap-4">
              <div className="flex items-center gap-2 sm:gap-6">
                <button className="text-sm font-bold text-white bg-gray-900 px-4 py-2 rounded-full transition-colors">Bán chạy nhất</button>
                <button className="text-sm font-medium text-gray-500 hover:text-gray-900 px-2 transition-colors">Mới nhất</button>
                <button className="text-sm font-medium text-gray-500 hover:text-gray-900 px-2 transition-colors">Giá: Thấp đến Cao</button>
              </div>
              <span className="text-xs font-medium text-gray-500">Hiển thị 1 - 8 của 240 sản phẩm</span>
            </div>

            {/* Grid Render bằng Map */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
              {MOCK_PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Phân trang (Pagination) */}
            <div className="mt-16 flex justify-center items-center gap-1.5">
              <button className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-500/20">1</button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 font-medium text-sm transition-all">2</button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 font-medium text-sm transition-all">3</button>
              <span className="px-2 text-gray-400">...</span>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 font-medium text-sm transition-all">12</button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-100 mt-16 pt-16 pb-8">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Cột Thương hiệu */}
          <div>
            <div className="flex items-center gap-2 text-blue-500 mb-5">
              <Hexagon className="w-6 h-6 fill-current" />
              <span className="font-bold text-xl tracking-tight text-gray-900">LUMINA</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs pr-4">
              Trải nghiệm mua sắm thời trang trực tuyến hàng đầu với sự lựa chọn đa dạng và chất lượng vượt trội.
            </p>
          </div>
          
          {/* Cột Hỗ trợ */}
          <div>
            <h4 className="font-bold text-sm text-gray-900 uppercase tracking-wider mb-6">HỖ TRỢ</h4>
            <ul className="space-y-3.5 text-sm text-gray-500 font-medium">
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Trung tâm trợ giúp</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Vận chuyển & Giao hàng</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Đổi trả & Hoàn tiền</Link></li>
            </ul>
          </div>

          {/* Cột Công ty */}
          <div>
            <h4 className="font-bold text-sm text-gray-900 uppercase tracking-wider mb-6">CÔNG TY</h4>
            <ul className="space-y-3.5 text-sm text-gray-500 font-medium">
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Về chúng tôi</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Tuyển dụng</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Điều khoản dịch vụ</Link></li>
            </ul>
          </div>

          {/* Cột Bản tin */}
          <div>
            <h4 className="font-bold text-sm text-gray-900 uppercase tracking-wider mb-6">BẢN TIN</h4>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input placeholder="Email của bạn" className="bg-white text-sm h-11 border-gray-200" />
              <Button className="h-11 px-6 font-bold bg-gray-900 hover:bg-gray-800 text-white rounded-md shadow-md">
                Đăng ký
              </Button>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 text-center border-t border-gray-200 pt-8 text-xs font-medium text-gray-400">
          © 2024 Lumina Fashion. Bảo lưu mọi quyền. Thiết kế bởi Elite AI.
        </div>
      </footer>
    </div>
  );
}