'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

// 1. Định nghĩa Type chuẩn xác cho dữ liệu form
interface SignInData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter(); // Dùng để chuyển trang sau khi login thành công

  // 2. Tích hợp Type SignInData và lấy trạng thái isSubmitting
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInData>({
    mode: 'onChange',
  });

  const onSubmit = async (data: SignInData) => {
    try {
      const response = await fetch("http://localhost:5122/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      // 1. Đọc kết quả dưới dạng text thô trước để tránh lỗi sập JSON
      const textResult = await response.text();
      
      // 2. Kiểm tra nếu Backend trả về rỗng
      if (!textResult) {
         alert(`Lỗi Backend! Status Code: ${response.status}. Server kết nối được nhưng không trả về dữ liệu.`);
         return;
      }

      // 3. Nếu có dữ liệu thì mới parse sang JSON
      const result = JSON.parse(textResult);

      if (response.ok) {
        localStorage.setItem("jwt_token", result.token);
        router.push('main/homepage');
      } else {
        alert(result.message || "Đăng nhập thất bại. Vui lòng kiểm tra lại!");
      }
    } catch (error) {
      console.error('Lỗi khi gọi API:', error);
      alert("Đã xảy ra lỗi trong quá trình xử lý. Vui lòng nhấn F12 để xem chi tiết!");
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex font-sans antialiased text-gray-900 bg-white"
      style={{ fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
    >
      
      {/* Nửa Trái - Hình ảnh minh họa */}
      <div className="relative hidden lg:flex w-1/2 bg-zinc-900">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("/images/auth-bg.jpg")' }} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-16 left-16 right-16 text-white">
          <p className="text-3xl font-medium mb-6 italic leading-relaxed">
            "Design is not just what it looks like and feels like. Design is how it works."
          </p>
          <p className="text-sm font-bold tracking-[0.2em] text-gray-300 uppercase">
            — THE AUTHFLOW COLLECTION
          </p>
        </div>
      </div>

      {/* Nửa Phải - Form đăng nhập */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-24 relative">
        <div className="w-full max-w-[440px]">
          <div className="mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 text-gray-900">
              Chào mừng trở lại
            </h1>
            <p className="text-base text-gray-500 leading-relaxed">
              Đăng nhập vào tài khoản của bạn để tiếp tục trải nghiệm những bộ sưu tập mới nhất.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Trường Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-gray-700">Địa chỉ Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  className={`pl-11 h-12 rounded-xl border-gray-300 text-base ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  {...register('email', {
                    required: 'Vui lòng nhập địa chỉ email',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Định dạng email không hợp lệ',
                    },
                  })}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-500 mt-1.5 flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[9px] font-bold">!</span>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Trường Mật khẩu */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-semibold text-gray-700">Mật khẩu</label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-bold text-[#00c8f8] hover:text-[#00b0db] transition-colors"
                >
                  Quên mật khẩu?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`pl-11 pr-11 h-12 rounded-xl border-gray-300 text-base tracking-wide ${errors.password ? 'border-red-500' : ''}`}
                  {...register('password', { required: 'Vui lòng nhập mật khẩu' })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-500 mt-1.5 flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[9px] font-bold">!</span>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Ghi nhớ đăng nhập */}
            <div className="flex items-center space-x-3 pt-1">
              <Checkbox 
                id="rememberMe" 
                className="w-5 h-5 rounded border-gray-300 text-[#00c8f8] data-[state=checked]:bg-[#00c8f8] data-[state=checked]:border-[#00c8f8]" 
                {...register('rememberMe')} 
              />
              <label
                htmlFor="rememberMe"
                className="text-sm font-medium text-gray-600 cursor-pointer select-none"
              >
                Ghi nhớ đăng nhập cho lần sau
              </label>
            </div>

            {/* Nút Đăng nhập - 4. Thêm loading state */}
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full h-12 rounded-xl text-base font-bold bg-[#00c8f8] hover:bg-[#00b0db] text-white transition-all shadow-md shadow-[#00c8f8]/20 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Đang xử lý...' : 'Đăng Nhập'}
              {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
            </Button>
          </form>

          {/* Dải phân cách */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-wider">
              <span className="bg-white px-4 text-gray-400">
                HOẶC TIẾP TỤC VỚI
              </span>
            </div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" type="button" className="h-12 rounded-xl font-medium border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </Button>
            <Button variant="outline" type="button" className="h-12 rounded-xl font-medium border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              <svg className="mr-2 h-5 w-5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </Button>
          </div>

          {/* Đăng ký */}
          <div className="mt-10 text-center text-base font-medium text-gray-600">
            Bạn chưa có tài khoản?{' '}
            <Link href="/sign-up" className="font-bold text-[#00c8f8] hover:text-[#00b0db] hover:underline transition-colors">
              Tạo tài khoản mới
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}