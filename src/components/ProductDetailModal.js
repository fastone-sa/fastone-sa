import React from 'react';

const ProductDetailModal = ({
  selectedProduct,
  isModalOpen,
  setIsModalOpen,
  products,
  toggleFavorite,
  isFavorite,
  addToCompare,
  formatCurrency,
  formatNumber,
  calculatePotentialEarnings,
  scheduleProductPost,
}) => {
  if (!isModalOpen || !selectedProduct) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="relative">
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="w-full h-64 object-cover"
          />

          <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white text-sm font-medium px-2 py-1 rounded-full">
            {selectedProduct.category}
          </div>

          <div className="absolute top-4 right-16 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-lg px-4 py-2 rounded-full shadow-lg">
            #{products.findIndex(p => p.id === selectedProduct.id) + 1}
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold text-gray-800">{selectedProduct.name}</h2>
            <div className="flex gap-2">
              <button
                onClick={() => toggleFavorite(selectedProduct)}
                className={`p-3 rounded-lg transition-colors ${
                  isFavorite(selectedProduct.id)
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              <button
                onClick={() => addToCompare(selectedProduct)}
                className="p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                </svg>
              </button>
            </div>
          </div>

          <p className="text-gray-600 text-xl mb-6">{selectedProduct.description}</p>

          {/* Product Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500">السعر</div>
              <div className="text-2xl font-bold text-green-600">{formatCurrency(selectedProduct.price)}</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500">نسبة العمولة</div>
              <div className="text-2xl font-bold text-blue-600">{selectedProduct.commission_rate}%</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500">حجم المبيعات</div>
              <div className="text-2xl font-bold text-purple-600">{formatNumber(selectedProduct.sales_volume)}</div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-lg">
              <div className="text-sm opacity-90">نقاط الرواج</div>
              <div className="text-2xl font-bold">{selectedProduct.trend_score}</div>
            </div>
          </div>

          {/* Performance Stats */}
          <div className="bg-gray-50 p-4 rounded-lg mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4">أداء المنتج</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-3 rounded-lg">
                <div className="text-sm text-gray-500">عدد النقرات</div>
                <div className="text-xl font-bold text-blue-600">{formatNumber(selectedProduct.performance.clicks)}</div>
              </div>

              <div className="bg-white p-3 rounded-lg">
                <div className="text-sm text-gray-500">عدد التحويلات</div>
                <div className="text-xl font-bold text-green-600">{formatNumber(selectedProduct.performance.conversions)}</div>
              </div>

              <div className="bg-white p-3 rounded-lg">
                <div className="text-sm text-gray-500">معدل التحويل</div>
                <div className="text-xl font-bold text-purple-600">
                  {((selectedProduct.performance.conversions / selectedProduct.performance.clicks) * 100).toFixed(2)}%
                </div>
              </div>
            </div>
          </div>

          {/* Potential Earnings */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-lg mb-8">
            <h3 className="text-lg font-bold mb-2">الأرباح المحتملة الشهرية</h3>
            <div className="text-3xl font-bold">
              {formatCurrency(calculatePotentialEarnings(selectedProduct))}
            </div>
            <p className="text-sm opacity-90 mt-1">بناءً على الأداء الحالي</p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <a
              href={selectedProduct.affiliate_link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 text-center text-lg transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              الحصول على الرابط والبدء في التسويق
            </a>

            <button
              onClick={() => {
                navigator.clipboard.writeText(selectedProduct.affiliate_link).then(() => {
                  alert('تم نسخ الرابط إلى الحافظة!');
                }).catch(() => {
                  alert('فشل في نسخ الرابط');
                });
              }}
              className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 text-center text-lg transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <svg className="h-5 w-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              نسخ رابط المنتج
            </button>

            <button
              onClick={() => scheduleProductPost(selectedProduct)}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 text-center text-lg transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <svg className="h-5 w-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              نشر تلقائي
            </button>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500">
              النقر على الرابط أعلاه سيأخذك إلى صفحة المنتج للحصول على رابط التسويق الخاص بك
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
