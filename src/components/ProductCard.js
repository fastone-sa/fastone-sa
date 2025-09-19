import React from 'react';

const ProductCard = ({
  product,
  displayedProducts,
  viewMode,
  isFavorite,
  toggleFavorite,
  addToCompare,
  scheduleProductPost,
  formatCurrency,
  formatNumber,
  setSelectedProduct,
  setIsModalOpen,
  socialAccounts,
  setShowSocialIntegration
}) => {
  const openModal = () => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleSchedulePost = (e) => {
    e.stopPropagation();
    const connectedPlatforms = Object.entries(socialAccounts)
      .filter(([_, account]) => account.connected)
      .map(([platform]) => platform);

    if (connectedPlatforms.length === 0) {
      alert('يرجى ربط حساب اجتماعي أولاً');
      setShowSocialIntegration(true);
      return;
    }

    scheduleProductPost(product);
  };

  if (viewMode === 'grid') {
    return (
      <div
        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group cursor-pointer"
        onClick={openModal}
      >
        {/* Rank Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-lg px-3 py-1 rounded-full shadow-lg">
            #{displayedProducts.findIndex(p => p.id === product.id) + 1}
          </div>
        </div>

        {/* Product Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white text-xs font-medium px-2 py-1 rounded-full">
            {product.category}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
            {product.name}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">السعر:</span>
              <span className="font-bold text-green-600">{formatCurrency(product.price)}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">نسبة العمولة:</span>
              <span className="font-bold text-blue-600">{product.commission_rate}%</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">حجم المبيعات:</span>
              <span className="font-bold text-purple-600">{formatNumber(product.sales_volume)}</span>
            </div>

            <div className="flex justify-between items-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold px-3 py-2 rounded-lg">
              <span>نقاط الرواج:</span>
              <span>{product.trend_score}</span>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(product);
              }}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                isFavorite(product.id)
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <svg className="h-4 w-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {isFavorite(product.id) ? 'إزالة' : 'إضافة'}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCompare(product);
              }}
              className="flex-1 py-2 px-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <svg className="h-4 w-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
              </svg>
              مقارنة
            </button>
          </div>

          <div className="flex gap-2">
            <a
              href={product.affiliate_link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 text-center transform hover:scale-105 shadow-md hover:shadow-lg block"
            >
              الحصول على الرابط
            </a>

            <button
              onClick={handleSchedulePost}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 text-center transform hover:scale-105 shadow-md hover:shadow-lg"
              title="نشر تلقائي على الحسابات المرتبطة"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row gap-6 hover:shadow-xl transition-all duration-300"
      onClick={openModal}
    >
      {/* List View */}
      <div className="md:w-48 flex-shrink-0">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-32 object-cover rounded-lg"
          />
          <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white text-xs font-medium px-2 py-1 rounded-full">
            {product.category}
          </div>
          <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-sm px-2 py-1 rounded-full">
            #{displayedProducts.findIndex(p => p.id === product.id) + 1}
          </div>
        </div>
      </div>

      <div className="flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(product);
              }}
              className={`p-2 rounded-lg transition-colors ${
                isFavorite(product.id)
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCompare(product);
              }}
              className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
              </svg>
            </button>

            <button
              onClick={handleSchedulePost}
              className="p-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
              title="نشر تلقائي"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </button>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="text-xs text-gray-500">السعر</div>
            <div className="text-lg font-bold text-green-600">{formatCurrency(product.price)}</div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="text-xs text-gray-500">العمولة</div>
            <div className="text-lg font-bold text-blue-600">{product.commission_rate}%</div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="text-xs text-gray-500">المبيعات</div>
            <div className="text-lg font-bold text-purple-600">{formatNumber(product.sales_volume)}</div>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-3 rounded-lg">
            <div className="text-xs opacity-90">الرواج</div>
            <div className="text-lg font-bold">{product.trend_score}</div>
          </div>
        </div>

        <div className="flex gap-2">
          <a
            href={product.affiliate_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 text-center transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            الحصول على الرابط
          </a>

          <button
            onClick={handleSchedulePost}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 text-center transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            نشر تلقائي
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
