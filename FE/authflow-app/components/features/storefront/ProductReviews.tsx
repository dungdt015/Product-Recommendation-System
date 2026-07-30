import React from 'react';

// Mock data cho danh sách đánh giá
const MOCK_REVIEWS = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    avatar: 'https://placehold.co/100x100/e2e8f0/64748b?text=AN',
    verified: true,
    date: '15 tháng 10, 2023',
    rating: 5,
    content: 'Sản phẩm thực sự vượt mong đợi của tôi. Hoàn thiện cực kỳ cao cấp, đóng gói cẩn thận. Tôi rất ấn tượng với tốc độ xử lý và chất lượng hiển thị của màn hình. Pin dùng được rất lâu, phù hợp cho công việc di động cả ngày.',
    images: [
      'https://placehold.co/300x300/e2e8f0/64748b?text=Img1',
      'https://placehold.co/300x300/e2e8f0/64748b?text=Img2'
    ],
    likes: 34
  },
  {
    id: 2,
    name: 'Trần Thị Minh',
    avatar: 'https://placehold.co/100x100/e2e8f0/64748b?text=TM',
    verified: true,
    date: '08 tháng 10, 2023',
    rating: 4,
    content: 'Giao hàng nhanh, nhân viên nhiệt tình. Máy dùng tốt, mượt mà. Tuy nhiên phần loa hơi nhỏ hơn một chút so với kỳ vọng của mình nhưng tổng thể vẫn rất xứng đáng với giá tiền.',
    images: [],
    likes: 12
  },
  {
    id: 3,
    name: 'Lê Hoàng Long',
    avatar: 'https://placehold.co/100x100/e2e8f0/64748b?text=HL',
    verified: true,
    date: '28 tháng 09, 2023',
    rating: 5,
    content: 'Đã nhận được hàng sau 2 ngày đặt. Shop tư vấn rất có tâm. Đây là lần thứ 3 mình mua tại đây và chưa bao giờ thất vọng. Sản phẩm chính hãng, đầy đủ giấy tờ bảo hành.',
    images: [
      'https://placehold.co/300x300/e2e8f0/64748b?text=Img3'
    ],
    likes: 45
  },
  {
    id: 4,
    name: 'Phạm Thu Hà',
    avatar: 'https://placehold.co/100x100/e2e8f0/64748b?text=TH',
    verified: false,
    date: '12 tháng 09, 2023',
    rating: 5,
    content: 'Màu sắc bên ngoài đẹp hơn trong ảnh nhiều. Cảm giác cầm nắm chắc chắn, không bị bám vân tay. Rất hài lòng với dịch vụ chăm sóc khách hàng sau khi mua của shop.',
    images: [],
    likes: 8
  }
];

// SVG Component cho Ngôi sao
const StarIcon = ({ filled = true, className = "w-4 h-4" }: { filled?: boolean, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={filled ? "0" : "1.5"} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
  </svg>
);

export default function ProductReviews() {
  return (
    <div className="w-full font-sans text-gray-800">
      
      {/* Header (Optional - Có thể bỏ qua nếu trang cha đã có) */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Đánh giá & Xếp hạng</h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 w-full">
        
        {/* LEFT COLUMN: Overview & Write Review (Width: 1/3 on large screens) */}
        <div className="w-full lg:w-1/3 flex flex-col gap-8">
          
          {/* Summary Card */}
          <div className="bg-cyan-50/50 border border-cyan-100 rounded-2xl p-8 flex flex-col items-center">
            <h3 className="text-5xl font-extrabold text-gray-900 mb-2">4.8</h3>
            <div className="flex text-cyan-400 mb-2">
              <StarIcon className="w-5 h-5" />
              <StarIcon className="w-5 h-5" />
              <StarIcon className="w-5 h-5" />
              <StarIcon className="w-5 h-5" />
              <StarIcon filled={false} className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-sm text-gray-500 mb-8">Dựa trên 1,248 đánh giá</p>

            {/* Progress Bars */}
            <div className="w-full flex flex-col gap-3">
              {[
                { star: 5, percent: 80, count: 950 },
                { star: 4, percent: 15, count: 190 },
                { star: 3, percent: 5, count: 80 },
                { star: 2, percent: 2, count: 25 },
                { star: 1, percent: 1, count: 13 },
              ].map((item) => (
                <div key={item.star} className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 w-8 text-gray-600 font-medium">
                    {item.star} <StarIcon className="w-3 h-3 text-cyan-400" />
                  </div>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-cyan-400 rounded-full" 
                      style={{ width: `${item.percent}%` }}
                    ></div>
                  </div>
                  <div className="w-8 text-right text-gray-500 text-xs">
                    {item.count}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-center text-gray-500 mt-8 leading-relaxed">
              98% khách hàng hài lòng và sẵn sàng giới thiệu sản phẩm này cho bạn bè.
            </p>
          </div>

          {/* Write Review Section */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h4 className="text-lg font-bold text-gray-900 mb-2">Chia sẻ trải nghiệm của bạn</h4>
            <p className="text-sm text-gray-500 mb-6">
              Bạn đã sử dụng sản phẩm này? Hãy giúp người dùng khác bằng cách để lại đánh giá thực tế của bạn.
            </p>
            <button className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 text-white font-semibold rounded-xl transition shadow-lg shadow-cyan-200/50">
              Viết đánh giá của bạn
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: Review List (Width: 2/3 on large screens) */}
        <div className="w-full lg:w-2/3">
          
          {/* List Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-gray-900">Tất cả đánh giá</h3>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-semibold">1,248</span>
            </div>
            
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 font-medium flex items-center gap-2 hover:bg-gray-50 transition">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                </svg>
                Lọc theo
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 ml-1"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 font-medium flex items-center gap-2 hover:bg-gray-50 transition">
                Mới nhất
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 ml-1"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="flex flex-col gap-6">
            {MOCK_REVIEWS.map((review) => (
              <div key={review.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                
                {/* User Info & Rating */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900 text-sm">{review.name}</h4>
                        {review.verified && (
                          <span className="flex items-center gap-1 text-[10px] font-semibold text-cyan-500 bg-cyan-50 px-2 py-0.5 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                            Đã mua hàng
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex text-cyan-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} filled={i < review.rating} className="w-4 h-4" />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  {review.content}
                </p>

                {/* Attached Images */}
                {review.images && review.images.length > 0 && (
                  <div className="flex gap-3 mb-4">
                    {review.images.map((img, idx) => (
                      <div key={idx} className="w-20 h-20 rounded-lg overflow-hidden border border-gray-100 cursor-pointer hover:opacity-80 transition">
                        <img src={img} alt="Review attachment" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-4 pt-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
                    </svg>
                    Hữu ích ({review.likes})
                  </button>
                  <button className="text-xs font-medium text-gray-500 hover:text-cyan-500 transition">
                    Phản hồi
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="mt-8 flex justify-center">
            <button className="px-8 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-50 transition shadow-sm">
              Xem thêm các đánh giá khác
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}