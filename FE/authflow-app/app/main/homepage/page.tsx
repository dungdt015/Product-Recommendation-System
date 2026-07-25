'use client';

import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Search, ShoppingCart, Heart, Star, Sparkles, ChevronRight, 
  ChevronLeft, ArrowRight, Activity, MapPin, Mail, Phone, RefreshCw, Hexagon
} from 'lucide-react';

// Nhập component AbandonedCartAlert vào đây
import AbandonedCartAlert from '@/components/features/storefront/AbandonedCartAlert';

// ==========================================
// COMPONENT: THẺ SẢN PHẨM GỢI Ý (AI SUGGESTION)
// ==========================================
interface AICardProps {
  category: string;
  name: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
}

const AICard = ({ category, name, price, rating, reviews, image }: AICardProps) => (
  <div className="group flex flex-col cursor-pointer min-w-[220px] bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all border border-gray-100">
    <div className="relative bg-gray-100 aspect-[4/3] overflow-hidden">
      {/* Badge AI */}
      <div className="absolute top-3 left-3 z-10 bg-purple-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
        <Sparkles className="w-3 h-3" /> Lựa chọn từ AI
      </div>
      {/* Nút thả tim */}
      <button className="absolute top-3 right-3 z-10 bg-white/90 p-1.5 rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-all shadow-sm">
        <Heart className="w-4 h-4" />
      </button>
      {/* Image */}
      <div 
        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500 bg-zinc-200"
        style={{ backgroundImage: `url(${image})` }}
      />
    </div>
    <div className="p-4 flex flex-col flex-1">
      <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{category}</span>
      <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2">{name}</h3>
      <div className="flex items-center gap-1.5 mb-3">
        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
        <span className="text-xs font-bold text-gray-700">{rating}</span>
        <span className="text-xs text-gray-400">({reviews} đánh giá)</span>
      </div>
      <span className="font-black text-gray-900 mt-auto">{price}</span>
    </div>
  </div>
);

// ==========================================
// COMPONENT: THẺ SẢN PHẨM XU HƯỚNG (TRENDING)
// ==========================================
interface TrendCardProps {
  category: string;
  name: string;
  price: string;
  rating: number;
  badge: string;
  image: string;
}

const TrendCard = ({ category, name, price, rating, badge, image }: TrendCardProps) => (
  <div className="group flex flex-col cursor-pointer">
    <div className="relative bg-gray-100 aspect-square rounded-2xl overflow-hidden mb-4">
      {/* Badge */}
      <div className="absolute top-3 right-3 z-10 bg-[#00c8f8] text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wide shadow-sm">
        {badge}
      </div>
      {/* Image */}
      <div 
        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500 bg-zinc-200"
        style={{ backgroundImage: `url(${image})` }}
      />
    </div>
    <div className="flex flex-col flex-1 px-1">
      <span className="text-[11px] font-bold text-[#00c8f8] uppercase tracking-wider mb-1">{category}</span>
      <h3 className="font-bold text-gray-900 text-base mb-1">{name}</h3>
      <div className="flex justify-between items-center mt-1">
        <span className="font-bold text-gray-900 text-sm">{price}</span>
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-bold text-gray-700">{rating}</span>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// MAIN PAGE: TRANG CHỦ CÁ NHÂN HÓA
// ==========================================
export default function PersonalizedHomePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      
      {/* HEADER */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-md z-50">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-[#00c8f8]">
            <Hexagon className="w-7 h-7 fill-current" />
            <span className="font-black text-xl tracking-tight text-gray-900">LUXURY AI</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-6 font-bold text-sm">
            <Link href="#" className="text-gray-900">Cửa hàng</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900">Bộ sưu tập</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-900">Cộng đồng</Link>
            <Link href="#" className="text-[#00c8f8] flex items-center gap-1">
              Ưu đãi AI <Sparkles className="w-3 h-3" />
            </Link>
          </nav>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-sm relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Tìm kiếm sản phẩm, thương hiệu..." 
              className="w-full pl-9 bg-gray-50/50 border-transparent focus-visible:ring-[#00c8f8] rounded-full h-9 text-xs"
            />
          </div>

          {/* Actions & Profile */}
          <div className="flex items-center gap-5">
            <button className="text-gray-600 hover:text-[#00c8f8] transition-colors"><RefreshCw className="w-5 h-5" /></button>
            <button className="text-gray-600 hover:text-[#00c8f8] transition-colors"><ShoppingCart className="w-5 h-5" /></button>
            
            <div className="flex items-center gap-3 pl-5 border-l border-gray-200 cursor-pointer">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-bold text-gray-900">Minh Anh</div>
                <div className="text-[10px] text-gray-500 font-medium">Thành viên Premium</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-zinc-200 overflow-hidden ring-2 ring-transparent hover:ring-[#00c8f8] transition-all">
                <div className="w-full h-full bg-cover" style={{ backgroundImage: 'url("https://i.pravatar.cc/150?img=5")' }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-[1300px] mx-auto px-4 sm:px-6 py-8">
        
        {/* HERO BANNER */}
        <section className="relative w-full h-[400px] lg:h-[460px] rounded-[2rem] overflow-hidden mb-16 shadow-sm border border-gray-100 flex items-center">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-zinc-100"
            style={{ backgroundImage: 'url("/images/hero-smart-home.jpg")' }}
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
          
          {/* Banner Content */}
          <div className="relative z-10 w-full max-w-2xl px-8 lg:px-16">
            <div className="inline-flex items-center gap-1.5 bg-[#e0fcfb] text-[#00c8f8] text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wider uppercase mb-5">
              <Sparkles className="w-3.5 h-3.5" /> Cá nhân hóa cho bạn
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-black text-gray-900 leading-[1.15] mb-5">
              Nâng Tầm Không Gian <br/>
              <span className="text-[#00c8f8] italic">Sống Thông Minh</span>
            </h1>
            
            <p className="text-sm text-gray-600 leading-relaxed mb-8 max-w-md font-medium">
              Dựa trên sở thích của bạn về thiết bị âm thanh và nhà thông minh, chúng tôi đã chuẩn bị những ưu đãi đặc biệt dành riêng cho Minh Anh.
            </p>
            
            <div className="flex items-center gap-4">
              <Button className="h-12 px-8 bg-[#00c8f8] hover:bg-[#00b0db] text-white rounded-full font-bold shadow-lg shadow-[#00c8f8]/30 transition-all">
                Khám phá ngay
              </Button>
              <Button variant="outline" className="h-12 px-6 rounded-full font-bold border-gray-300 text-gray-700 hover:bg-gray-50">
                Xem lịch sử mua
              </Button>
            </div>
          </div>

          {/* Slider Controls (Mockup) */}
          <div className="absolute bottom-8 right-8 flex items-center gap-2 z-10">
            <button className="w-10 h-10 rounded-full bg-white/50 backdrop-blur-md flex items-center justify-center text-gray-800 hover:bg-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors shadow-sm">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            <div className="w-6 h-1.5 bg-[#00c8f8] rounded-full" />
            <div className="w-2 h-1.5 bg-gray-300 rounded-full" />
            <div className="w-2 h-1.5 bg-gray-300 rounded-full" />
          </div>
        </section>

        {/* SECTION: GỢI Ý RIÊNG CHO BẠN */}
        <section className="mb-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-[#00c8f8] text-[11px] font-black tracking-wider uppercase mb-2">
                <Sparkles className="w-4 h-4" /> AI SUGGESTION
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Gợi ý riêng cho bạn</h2>
              <p className="text-sm text-gray-500 font-medium">
                Những sản phẩm được hệ thống AI của chúng tôi phân tích phù hợp với phong cách của bạn.
              </p>
            </div>
            <Link href="#" className="flex items-center gap-1 text-sm font-bold text-[#00c8f8] hover:text-[#00b0db] transition-colors">
              Xem tất cả gợi ý <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <AICard category="ÂM THANH" name="Tai Nghe Sony" price="8.490.000₫" rating={4.9} reviews={120} image="/images/prod-ai-1.jpg" />
            <AICard category="PHỤ KIỆN" name="Bàn Phím Cơ Keychron Q1" price="3.250.000₫" rating={4.8} reviews={85} image="/images/prod-ai-2.jpg" />
            <AICard category="SMART HOME" name="Đèn Bàn Xiaomi Mi Smart" price="990.000₫" rating={4.7} reviews={210} image="/images/prod-ai-3.jpg" />
            <AICard category="ÂM THANH" name="Loa Bluetooth Marshall" price="4.790.000₫" rating={4.9} reviews={342} image="/images/prod-ai-4.jpg" />
            <AICard category="PHỤ KIỆN" name="Chuột Gaming Logitech G" price="2.890.000₫" rating={4.8} reviews={154} image="/images/prod-ai-5.jpg" />
          </div>
        </section>

        {/* SECTION: XU HƯỚNG HIỆN TẠI */}
        <section className="mb-20">
          <div className="text-center mb-10 flex flex-col items-center">
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mb-4 text-purple-600">
              <Activity className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-3">Xu Hướng Hiện Tại</h2>
            <p className="text-sm text-gray-500 font-medium max-w-lg">
              Khám phá những sản phẩm đang làm mưa làm gió trong cộng đồng LUXURY AI tuần này.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            <TrendCard category="SMARTWATCH" name="Apple Watch Series 9" price="10.200.000₫" rating={4.9} badge="BEST SELLER" image="/images/trend-1.jpg" />
            <TrendCard category="MÁY ẢNH" name="Máy Ảnh Fujifilm X100V" price="35.500.000₫" rating={4.8} badge="HOT TREND" image="/images/trend-2.jpg" />
            <TrendCard category="PHỤ KIỆN" name="Túi Đeo Chéo Peak Design" price="3.890.000₫" rating={4.7} badge="MỚI NHẤT" image="/images/trend-3.jpg" />
            <TrendCard category="ĐỜI SỐNG" name="Bình Giữ Nhiệt Hydro Flask" price="1.250.000₫" rating={4.9} badge="RESTOCK" image="/images/trend-4.jpg" />
          </div>
        </section>

        {/* ========================================== */}
        {/* NHÚNG COMPONENT: ABANDONED CART ALERT     */}
        {/* ========================================== */}
        <section className="mb-20 flex flex-col items-center">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest bg-cyan-50 px-3 py-1 rounded-full">
              Góc nhắc nhở
            </span>
          </div>
          <AbandonedCartAlert />
        </section>

        {/* SECTION: ĐĂNG KÝ NHẬN TIN TỨC AI (NEWSLETTER) */}
        <section className="bg-gradient-to-br from-[#e6fbfa] to-[#d4f8f6] rounded-[2rem] p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 border border-[#baf0ec]">
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-black text-gray-900 mb-3">Đăng ký nhận tin tức AI</h2>
            <p className="text-sm text-gray-600 font-medium mb-8 max-w-md leading-relaxed">
              Nhận thông báo về các sản phẩm mới bắt đầu dựa trên gu thẩm mỹ của bạn.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <Input 
                placeholder="Địa chỉ email của bạn" 
                className="bg-white h-12 text-sm border-transparent focus-visible:ring-[#00c8f8] rounded-xl flex-1 shadow-sm"
              />
              <Button className="h-12 px-8 font-bold bg-[#00c8f8] hover:bg-[#00b0db] text-white rounded-xl shadow-md shadow-[#00c8f8]/20">
                Đăng ký
              </Button>
            </div>
            <p className="text-[10px] text-gray-400 font-medium">
              Bằng việc đăng ký, bạn đồng ý với <Link href="#" className="underline">Điều khoản và Chính sách bảo mật</Link> của chúng tôi.
            </p>
          </div>

          {/* Special Promo Ticket Box */}
          <div className="w-full lg:w-auto bg-white rounded-2xl p-6 shadow-xl shadow-cyan-100/50 border border-gray-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-100 to-transparent rounded-bl-full opacity-50" />
            <div className="flex items-start gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-[#e0fcfb] flex items-center justify-center text-[#00c8f8]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-black text-sm text-gray-900">LUXURY AI</h4>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">ƯU ĐÃI ĐỘC QUYỀN</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 font-medium mb-5 max-w-[200px] leading-relaxed relative z-10">
              Đăng ký ngay để nhận được quyền làm chủ các sản phẩm "hot deal AI giảm". Cùng ngay <span className="font-bold text-[#00c8f8]">15%</span> cho đơn hàng tiếp theo.
            </p>
            <Button variant="outline" className="w-full h-10 border-[#00c8f8] text-[#00c8f8] hover:bg-[#e0fcfb] font-bold text-xs rounded-xl border-dashed">
              NHẬN MÃ GIẢM GIÁ <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100 mt-12 pt-16 pb-8">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="pr-4">
            <div className="flex items-center gap-2 text-[#00c8f8] mb-5">
              <Hexagon className="w-6 h-6 fill-current" />
              <span className="font-black text-xl tracking-tight text-gray-900">LUXURY AI</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-medium mb-6">
              Trải nghiệm mua sắm theo phong cách được hỗ trợ bởi công nghệ AI hàng đầu. Chúng tôi mang đến những sản phẩm chất lượng cao, phản ánh phong cách và cá tính của bạn.
            </p>
            <div className="flex gap-3">
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#00c8f8] hover:border-[#00c8f8] transition-colors"><Heart className="w-3.5 h-3.5" /></button>
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#00c8f8] hover:border-[#00c8f8] transition-colors"><Sparkles className="w-3.5 h-3.5" /></button>
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#00c8f8] hover:border-[#00c8f8] transition-colors"><Mail className="w-3.5 h-3.5" /></button>
            </div>
          </div>
          
          {/* Links Col 1 */}
          <div>
            <h4 className="font-bold text-sm text-gray-900 mb-6">Liên kết nhanh</h4>
            <ul className="space-y-3 text-xs text-gray-500 font-medium">
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Tài khoản cá nhân</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Cửa hàng AI</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Chính sách yêu thích</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Thẻ quà tặng</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Hệ thống AI Picks</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-bold text-sm text-gray-900 mb-6">Hỗ trợ khách hàng</h4>
            <ul className="space-y-3 text-xs text-gray-500 font-medium">
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Trung tâm trợ giúp</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Chính sách vận chuyển</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Hoàn trả & Đảm bảo</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Câu hỏi thường gặp</Link></li>
              <li><Link href="#" className="hover:text-[#00c8f8] transition-colors">Về chúng tôi</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-bold text-sm text-gray-900 mb-6">Liên hệ</h4>
            <ul className="space-y-4 text-xs text-gray-500 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#00c8f8] shrink-0 mt-0.5" />
                <span className="leading-relaxed">Tòa nhà Innovation, Khu Công nghệ cao, Quận 9, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#00c8f8] shrink-0" />
                <span>contact@luxuryai.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#00c8f8] shrink-0" />
                <span>+84 (028) 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between border-t border-gray-100 pt-8 text-[11px] font-medium text-gray-400">
          <p>© 2024 LUXURY AI. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-gray-900 transition-colors">Điều khoản dịch vụ</Link>
            <Link href="#" className="hover:text-gray-900 transition-colors">Chính sách bảo mật</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}