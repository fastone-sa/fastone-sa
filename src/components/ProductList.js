import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({
  currentProducts,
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
  setSearchTerm,
  setFilter,
  setSortBy,
  socialAccounts,
  setShowSocialIntegration
}) => {
  return (
    <>
      {currentProducts.length > 0 ? (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-6'}>
          {currentProducts.map((product) => (
            <ProductCard
              key={product.source_id}
              product={product}
              displayedProducts={displayedProducts}
              viewMode={viewMode}
              isFavorite={isFavorite}
              toggleFavorite={toggleFavorite}
              addToCompare={addToCompare}
              scheduleProductPost={scheduleProductPost}
              formatCurrency={formatCurrency}
              formatNumber={formatNumber}
              setSelectedProduct={setSelectedProduct}
              setIsModalOpen={setIsModalOpen}
              socialAccounts={socialAccounts}
              setShowSocialIntegration={setShowSocialIntegration}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl shadow-lg">
          <svg className="mx-auto h-20 w-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.467-.827-6.18-2.18M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <h3 className="mt-4 text-2xl font-medium text-gray-900">لا توجد منتجات مطابقة</h3>
          <p className="mt-2 text-gray-500 text-lg">جرب تعديل معايير البحث أو التصفية</p>
          <div className="mt-6">
            <button
              onClick={() => {
                setSearchTerm('');
                setFilter('all');
                setSortBy('rank');
              }}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductList;
