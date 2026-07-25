"use client";

import React, { useState } from "react";
import { Search, Ticket, CheckCircle2, ChevronRight, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CouponModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState<number | null>(1);

  const vouchers = [
    {
      id: 1,
      type: "Free",
      typeLabel: "VẬN CHUYỂN",
      title: "Miễn phí vận chuyển toàn quốc cho đơn hàng từ 250k",
      minSpend: "Đơn tối thiểu 250,000đ",
      expiry: "31/12/2024",
      progress: 100,
      missingAmount: null,
      isAvailable: true,
    },
    {
      id: 2,
      type: "50k",
      typeLabel: "GIẢM GIÁ",
      title: "Giảm ngay 50.000đ cho đơn hàng thời trang từ 500k",
      minSpend: "Đơn tối thiểu 500,000đ",
      expiry: "25/11/2024",
      progress: 60,
      missingAmount: "200,000đ",
      isAvailable: false,
    },
    {
      id: 3,
      type: "10%",
      typeLabel: "GIẢM GIÁ",
      title: "Giảm 10% tối đa 200k cho đơn hàng phụ kiện học tập",
      minSpend: "Đơn tối thiểu 1,000,000đ",
      expiry: "15/10/2024",
      progress: 30,
      missingAmount: "700,000đ",
      isAvailable: false,
    },
  ];

  return (
    <>
      <Button 
        variant="outline" 
        onClick={() => setIsOpen(true)}
        className="text-violet-600 border-violet-200 hover:bg-violet-50"
      >
        <Ticket className="w-4 h-4 mr-2" />
        Chọn mã giảm giá
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full sm:max-w-md md:max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-violet-700 m-0">
                <Ticket className="w-5 h-5" />
                Chọn mã giảm giá
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex flex-col gap-5 overflow-hidden flex-1">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Mã giảm giá/Mã quà tặng</p>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input 
                      placeholder="Nhập mã ưu đãi của bạn..." 
                      className="pl-9 bg-gray-50/50 border-gray-200 focus-visible:ring-violet-500 rounded-lg h-11"
                    />
                  </div>
                  <Button className="bg-violet-600 hover:bg-violet-700 text-white rounded-lg px-6 h-11 font-semibold transition-colors shadow-sm">
                    Áp dụng
                  </Button>
                </div>
              </div>

              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="flex justify-between items-end mb-3">
                  <h3 className="text-[13px] font-bold text-gray-500 uppercase tracking-wide">Mã ưu đãi của bạn</h3>
                  <button className="text-[13px] font-medium text-violet-600 hover:text-violet-700 flex items-center transition-colors">
                    Xem thêm điều kiện <ChevronRight className="w-3 h-3 ml-0.5" />
                  </button>
                </div>

                <div className="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar pb-2">
                  {vouchers.map((voucher) => {
                    const isSelected = selectedVoucher === voucher.id;
                    return (
                      <div 
                        key={voucher.id} 
                        className={`flex rounded-xl border relative transition-all duration-200 ${
                          isSelected 
                            ? "border-violet-500 bg-violet-50/30 ring-1 ring-violet-500/20" 
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <div className="w-24 border-r border-dashed border-gray-200 flex flex-col items-center justify-center p-3 flex-shrink-0">
                          <Ticket className={`w-8 h-8 mb-1 ${isSelected ? "text-violet-600" : "text-gray-400"}`} />
                          <span className={`text-base font-bold leading-none mb-1 ${isSelected ? "text-violet-700" : "text-gray-700"}`}>
                            {voucher.type}
                          </span>
                          <span className="text-[9px] font-bold text-gray-400 uppercase text-center leading-tight">
                            {voucher.typeLabel}
                          </span>
                        </div>

                        <div className="flex-1 p-3.5 pr-4 flex flex-col relative">
                          {isSelected && (
                            <div className="absolute top-3 right-3 text-emerald-500">
                              <CheckCircle2 className="w-5 h-5 fill-emerald-50" />
                            </div>
                          )}
                          
                          <h4 className={`text-sm font-bold pr-6 mb-1 ${isSelected ? "text-violet-900" : "text-gray-900"}`}>
                            {voucher.title}
                          </h4>
                          <p className="text-xs text-gray-500 mb-3">{voucher.minSpend}</p>

                          {!voucher.isAvailable && voucher.missingAmount && (
                            <div className="mb-3">
                              <div className="flex justify-between items-center text-[11px] mb-1.5">
                                <span className="text-red-500 font-medium">Bạn cần mua thêm {voucher.missingAmount}</span>
                                <span className="text-gray-400">{voucher.progress}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-violet-500 rounded-full" 
                                  style={{ width: `${voucher.progress}%` }}
                                />
                              </div>
                            </div>
                          )}

                          <div className="mt-auto pt-2 flex justify-between items-end">
                            <span className="text-[11px] text-gray-400 flex items-center gap-1">
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                              HSD: {voucher.expiry}
                            </span>
                            
                            <button 
                              onClick={() => voucher.isAvailable && setSelectedVoucher(voucher.id)}
                              disabled={!voucher.isAvailable}
                              className={`text-sm font-semibold transition-colors ${
                                !voucher.isAvailable 
                                  ? "text-gray-300 cursor-not-allowed" 
                                  : isSelected 
                                    ? "text-violet-600" 
                                    : "text-violet-600 hover:text-violet-800"
                              }`}
                            >
                              {isSelected ? "Bỏ chọn" : "Áp dụng"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 p-4 bg-gray-50/50 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Đã chọn</p>
                <p className="text-sm font-bold text-violet-700">
                  {selectedVoucher ? "1 mã giảm giá ưu đãi" : "Chưa chọn mã nào"}
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="ghost" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-gray-900 font-medium">
                  Quay lại
                </Button>
                <Button onClick={() => setIsOpen(false)} className="bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg px-6 shadow-md shadow-violet-200">
                  Xác nhận
                </Button>
              </div>
            </div>

          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #e5e7eb; border-radius: 20px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #d1d5db; }
      `}} />
    </>
  );
}