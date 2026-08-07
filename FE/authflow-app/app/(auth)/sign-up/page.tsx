'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { User, Mail, Lock, Eye, EyeOff, CheckCircle2, Circle } from 'lucide-react';

// 1. Khai báo Interface cho form dữ liệu
interface SignUpData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword?: string;
  terms?: boolean;
}

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter(); // Khởi tạo router để điều hướng

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }, // Trích xuất isSubmitting để làm UI Loading
  } = useForm<SignUpData>({
    mode: 'onChange',
  });

  // 2. Logic gọi API đến Backend
  const onSubmit = async (data: SignUpData) => {
    try {
      // Đóng gói dữ liệu. Bổ sung các trường mặc định mà Backend bắt buộc phải có
      const payload = {
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        phoneNumber: "", // Giá trị mặc định
        gender: "Other",
        dateOfBirth: new Date().toISOString(),
        avatarUrl: "",
        address: "",
        city: ""
      };

      const response = await fetch("http://localhost:5122/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const textResult = await response.text();

      // Kiểm tra phản hồi rỗng từ server (Lỗi 404, 500)
      if (!textResult) {
        alert(`Lỗi Backend! Status Code: ${response.status}. Server không trả về dữ liệu.`);
        return;
      }

      const result = JSON.parse(textResult);

      if (response.ok) {
        alert("Đăng ký thành công! Chuyển hướng đến trang Đăng nhập.");
        router.push('/sign-in'); // Điều hướng về form Login
      } else {
        alert(result.message || "Đăng ký thất bại. Vui lòng kiểm tra lại thông tin!");
      }
    } catch (error) {
      console.error('Lỗi khi gọi API Đăng ký:', error);
      alert("Đã xảy ra lỗi hệ thống. Không thể kết nối tới Backend.");
    }
  };

  const password = watch('password', '');

  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return (
    <div
      className="min-h-screen w-full flex font-sans antialiased text-gray-900 bg-white"
      style={{ fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
    >

      <div className="relative hidden lg:flex w-1/2 bg-zinc-900">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("/images/auth-bg-2.jpg")' }}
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

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 lg:p-24 relative overflow-y-auto">
        <div className="w-full max-w-[480px] py-8">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 text-gray-900">
              Bắt đầu hành trình
            </h1>
            <p className="text-base text-gray-500 leading-relaxed">
              Tham gia cùng cộng đồng AuthFlow để nhận được những ưu đãi độc quyền và trải nghiệm mua sắm cá nhân hóa.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Họ và tên */}
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-semibold text-gray-700">Họ và tên</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="fullName"
                  placeholder="Nguyễn Văn An"
                  className={`pl-11 h-12 rounded-xl border-gray-300 text-base ${errors.fullName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  {...register('fullName', { required: 'Vui lòng nhập họ và tên' })}
                />
              </div>
              {errors.fullName && (
                <p className="text-sm text-red-500 mt-1.5 flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[9px] font-bold">!</span>
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="an.nguyen@example.com"
                  className={`pl-11 h-12 rounded-xl border-gray-300 text-base ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  {...register('email', {
                    required: 'Vui lòng nhập email',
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

            {/* Mật khẩu */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-gray-700">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`pl-11 pr-11 h-12 rounded-xl border-gray-300 text-base tracking-wide ${errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  {...register('password', {
                    required: 'Vui lòng nhập mật khẩu',
                    validate: {
                      length: (v) => v.length >= 8 || 'Mật khẩu quá ngắn',
                      number: (v) => /\d/.test(v) || 'Thiếu chữ số',
                      special: (v) => /[!@#$%^&*(),.?":{}|<>]/.test(v) || 'Thiếu ký tự đặc biệt',
                    }
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              <div className="pt-2">
                <div className="flex gap-2 h-1.5 w-full rounded-full overflow-hidden mb-3">
                  <div className={`h-full flex-1 transition-colors duration-300 ${hasMinLength ? 'bg-[#00c8f8]' : 'bg-gray-200'}`} />
                  <div className={`h-full flex-1 transition-colors duration-300 ${hasNumber ? 'bg-[#00c8f8]' : 'bg-gray-200'}`} />
                  <div className={`h-full flex-1 transition-colors duration-300 ${hasSpecialChar ? 'bg-[#00c8f8]' : 'bg-gray-200'}`} />
                </div>
                <div className="space-y-2 text-xs font-medium">
                  <div className={`flex items-center gap-2 transition-colors ${hasMinLength ? 'text-gray-900' : 'text-gray-400'}`}>
                    {hasMinLength ? <CheckCircle2 className="h-4 w-4 text-[#00c8f8]" /> : <Circle className="h-4 w-4" />} Ít nhất 8 ký tự
                  </div>
                  <div className={`flex items-center gap-2 transition-colors ${hasNumber ? 'text-gray-900' : 'text-gray-400'}`}>
                    {hasNumber ? <CheckCircle2 className="h-4 w-4 text-[#00c8f8]" /> : <Circle className="h-4 w-4" />} Chứa ít nhất 1 số
                  </div>
                  <div className={`flex items-center gap-2 transition-colors ${hasSpecialChar ? 'text-gray-900' : 'text-gray-400'}`}>
                    {hasSpecialChar ? <CheckCircle2 className="h-4 w-4 text-[#00c8f8]" /> : <Circle className="h-4 w-4" />} Chứa ký tự đặc biệt
                  </div>
                </div>
              </div>
            </div>

            {/* Xác nhận mật khẩu */}
            <div className="space-y-2 pt-1">
              <label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700">Xác nhận mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`pl-11 pr-11 h-12 rounded-xl border-gray-300 text-base tracking-wide ${errors.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  {...register('confirmPassword', {
                    required: 'Vui lòng xác nhận mật khẩu',
                    validate: (value) => value === password || 'Mật khẩu không khớp',
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-sm text-red-500 mt-1.5 flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[9px] font-bold">!</span>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Điều khoản */}
            <div className="flex items-start gap-3 pt-4">
              <Checkbox
                id="terms"
                className="mt-1 w-5 h-5 shrink-0 rounded border-gray-300 text-[#00c8f8] data-[state=checked]:bg-[#00c8f8] data-[state=checked]:border-[#00c8f8]"
                {...register('terms')}
              />
              <div className="flex flex-col">
                <label
                  htmlFor="terms"
                  className="text-sm text-gray-600 leading-relaxed cursor-pointer select-none"
                >
                  Bằng cách nhấn đăng ký, bạn đồng ý với <Link href="/terms" className="font-semibold text-[#00c8f8] hover:text-[#00b0db] hover:underline transition-colors">Điều khoản dịch vụ</Link> và <Link href="/privacy" className="font-semibold text-[#00c8f8] hover:text-[#00b0db] hover:underline transition-colors">Chính sách bảo mật</Link> của chúng tôi.
                </label>
                {errors.terms && (
                  <p className="text-sm text-red-500 mt-1.5 flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[9px] font-bold">!</span>
                    {errors.terms.message}
                  </p>
                )}
              </div>
            </div>

            {/* Nút Đăng ký có trạng thái Loading */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 rounded-xl text-base font-bold bg-[#00c8f8] hover:bg-[#00b0db] text-white transition-all shadow-md shadow-[#00c8f8]/20 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Đang thiết lập...' : 'Tạo tài khoản'}
            </Button>
          </form>

          {/* Dải phân cách */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-wider">
              <span className="bg-white px-4 text-gray-400">
                HOẶC ĐĂNG KÝ BẰNG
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
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </Button>
          </div>

          {/* Đăng nhập */}
          <div className="mt-10 text-center text-base font-medium text-gray-600">
            Bạn đã có tài khoản?{' '}
            <Link href="/sign-in" className="font-bold text-[#00c8f8] hover:text-[#00b0db] hover:underline transition-colors">
              Đăng nhập ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}