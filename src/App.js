import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import AdminDashboard from './components/AdminDashboard';
import SocialMediaModal from './components/SocialMediaModal';
import ProductDetailModal from './components/ProductDetailModal';
import Filters from './components/Filters';
import Pagination from './components/Pagination';

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rank');
  const [showStats, setShowStats] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [compareProducts, setCompareProducts] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(8);
  const [adminMode, setAdminMode] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [earnings, setEarnings] = useState({
    totalEarnings: 12500,
    monthlyEarnings: 3200,
    pendingEarnings: 850,
    conversionRate: 4.2
  });
  const [adminStats, setAdminStats] = useState({
    totalProducts: 0,
    activeAffiliates: 45,
    totalClicks: 12500,
    totalConversions: 525
  });

  // Social Media Integration State
  const [socialAccounts, setSocialAccounts] = useState({
    youtube: { connected: false, username: '', channelId: '' },
    instagram: { connected: false, username: '' },
    tiktok: { connected: false, username: '' },
    facebook: { connected: false, pageId: '', pageName: '' }
  });

  const [showSocialIntegration, setShowSocialIntegration] = useState(false);
  const [autoPostSettings, setAutoPostSettings] = useState({
    enabled: false,
    schedule: 'immediate',
    platforms: {
      youtube: false,
      instagram: false,
      tiktok: false,
      facebook: false
    }
  });

  const [postingQueue, setPostingQueue] = useState([]);
  const [scheduledPosts, setScheduledPosts] = useState([]);

  // Simplified mock data
  const mockProducts = [
    {
      id: 1,
      name: "AI Smartwatch Pro",
      source_id: "ali_1",
      trend_score: 100.00,
      affiliate_link: "https://example.com/product1",
      category: "Electronics",
      price: 199.99,
      sales_volume: 9500,
      commission_rate: 8.5,
      description: "ساعة ذكية متطورة مع ميزات الذكاء الاصطناعي لمراقبة الصحة واللياقة البدنية",
      image: "https://placehold.co/400x400/4f46e5/ffffff?text=Smartwatch",
      last_updated: "2024-01-15",
      performance: { clicks: 1200, conversions: 85 }
    },
    {
      id: 2,
      name: "Organic Face Serum",
      source_id: "ali_2",
      trend_score: 125.00,
      affiliate_link: "https://example.com/product2",
      category: "Beauty",
      price: 29.99,
      sales_volume: 12000,
      commission_rate: 12.0,
      description: "سيروم وجه عضوي بتركيبة فريدة للعناية بالبشرة وإشراقتها",
      image: "https://placehold.co/400x400/f472b6/ffffff?text=Face+Serum",
      last_updated: "2024-01-15",
      performance: { clicks: 2100, conversions: 252 }
    },
    {
      id: 3,
      name: "Ultra-Light Drone X2",
      source_id: "amz_1",
      trend_score: 85.00,
      affiliate_link: "https://example.com/product3",
      category: "Gadgets",
      price: 299.99,
      sales_volume: 8000,
      commission_rate: 6.0,
      description: "طائرة درون خفيفة الوزن مع كاميرا 4K ونظام GPS متطور",
      image: "https://placehold.co/400x400/059669/ffffff?text=Drone",
      last_updated: "2024-01-15",
      performance: { clicks: 950, conversions: 57 }
    },
    {
      id: 4,
      name: "Wireless Earbuds Pro",
      source_id: "ali_3",
      trend_score: 78.50,
      affiliate_link: "https://example.com/product4",
      category: "Electronics",
      price: 89.99,
      sales_volume: 7850,
      commission_rate: 7.5,
      description: "سماعات أذن لاسلكية مع إلغاء الضوضاء ومدة بطارية تصل إلى 30 ساعة",
      image: "https://placehold.co/400x400/dc2626/ffffff?text=Earbuds",
      last_updated: "2024-01-15",
      performance: { clicks: 1800, conversions: 135 }
    }
  ];

  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProducts(mockProducts);
        setFavorites([]);
        setCompareProducts([]);
        setAdminStats(prev => ({
          ...prev,
          totalProducts: mockProducts.length
        }));

        // Load social accounts from localStorage (simulated)
        const savedAccounts = JSON.parse(localStorage.getItem('socialAccounts') || '{}');
        if (Object.keys(savedAccounts).length > 0) {
          setSocialAccounts(savedAccounts);
        }

        const savedAutoPost = JSON.parse(localStorage.getItem('autoPostSettings') || '{}');
        if (Object.keys(savedAutoPost).length > 0) {
          setAutoPostSettings(savedAutoPost);
        }
      } catch (err) {
        setError('فشل في تحميل البيانات');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Save social accounts to localStorage
  useEffect(() => {
    localStorage.setItem('socialAccounts', JSON.stringify(socialAccounts));
  }, [socialAccounts]);

  // Save auto post settings
  useEffect(() => {
    localStorage.setItem('autoPostSettings', JSON.stringify(autoPostSettings));
  }, [autoPostSettings]);

  // Handle product update
  const handleUpdateTrends = async () => {
    try {
      setUpdating(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setProducts(prev => [...prev]);
      setUpdating(false);
      alert('تم تحديث التصنيفات بنجاح!');
    } catch (err) {
      setError('فشل في تحديث التصنيفات');
      setUpdating(false);
    }
  };

  // Filter and sort products
  const getFilteredProducts = () => {
    let filtered = products.filter(product => {
      const matchesCategory = filter === 'all' || product.category === filter;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rank':
          return b.trend_score - a.trend_score;
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'commission':
          return b.commission_rate - a.commission_rate;
        case 'sales':
          return b.sales_volume - a.sales_volume;
        default:
          return b.trend_score - a.trend_score;
      }
    });

    return filtered;
  };

  // Get current page products
  const getCurrentPageProducts = () => {
    const allProducts = getFilteredProducts();
    const startIndex = (currentPage - 1) * productsPerPage;
    return allProducts.slice(startIndex, startIndex + productsPerPage);
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR'
    }).format(amount);
  };

  // Format number
  const formatNumber = (num) => {
    return new Intl.NumberFormat('ar-SA').format(num);
  };

  // Get page numbers
  const getPageNumbers = () => {
    const totalProducts = getFilteredProducts().length;
    const totalPages = Math.ceil(totalProducts / productsPerPage);
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  };

  // Toggle favorite
  const toggleFavorite = (product) => {
    const isFav = favorites.some(fav => fav.id === product.id);
    if (isFav) {
      setFavorites(favorites.filter(fav => fav.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  // Check if product is favorite
  const isFavorite = (productId) => {
    return favorites.some(fav => fav.id === productId);
  };

  // Add to compare
  const addToCompare = (product) => {
    if (compareProducts.some(p => p.id === product.id)) {
      alert('هذا المنتج موجود بالفعل في المقارنة');
      return;
    }

    if (compareProducts.length >= 3) {
      alert('يمكنك مقارنة 3 منتجات كحد أقصى');
      return;
    }

    setCompareProducts([...compareProducts, product]);
    alert(`تم إضافة ${product.name} للمقارنة`);
  };

  // Remove from compare
  const removeFromCompare = (productId) => {
    setCompareProducts(compareProducts.filter(p => p.id !== productId));
  };

  // Get categories
  const getCategories = () => {
    return ['all', ...new Set(products.map(p => p.category))];
  };

  // Admin login
  const handleAdminLogin = () => {
    // FIXME: This is a hardcoded password and a major security risk.
    // In a real application, this should be handled by a proper backend authentication system.
    if (adminPassword === 'admin123') {
      setAdminMode(true);
      setShowAdminLogin(false);
      setAdminPassword('');
      alert('مرحباً بك في لوحة التحكم الإدارية');
    } else {
      alert('كلمة المرور غير صحيحة');
    }
  };

  // Admin logout
  const handleAdminLogout = () => {
    setAdminMode(false);
    alert('تم تسجيل الخروج من لوحة التحكم الإدارية');
  };

  // Calculate potential earnings
  const calculatePotentialEarnings = (product) => {
    return (product.price * product.commission_rate / 100 * product.sales_volume * 0.05).toFixed(2);
  };

  // Social Media Integration Functions
  const connectSocialAccount = (platform) => {
    // In a real app, this would redirect to OAuth flow
    const mockUsernames = {
      youtube: 'مرتضى أحمد ل6ف',
      instagram: 'mrtdhmd103',
      tiktok: 'aboans473',
      facebook: '1686443450'
    };

    setSocialAccounts(prev => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        connected: true,
        username: mockUsernames[platform],
        ...(platform === 'youtube' && { channelId: 'UC_mock_channel_id' }),
        ...(platform === 'facebook' && { pageId: 'page_mock_id', pageName: 'My Business Page' })
      }
    }));

    alert(`تم ربط حساب ${platform} بنجاح!`);
  };

  const disconnectSocialAccount = (platform) => {
    setSocialAccounts(prev => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        connected: false,
        username: '',
        ...(platform === 'youtube' && { channelId: '' }),
        ...(platform === 'facebook' && { pageId: '', pageName: '' })
      }
    }));

    // Also disable auto posting for this platform
    setAutoPostSettings(prev => ({
      ...prev,
      platforms: {
        ...prev.platforms,
        [platform]: false
      }
    }));

    alert(`تم فصل حساب ${platform}`);
  };

  const toggleAutoPost = (platform) => {
    if (!socialAccounts[platform].connected) {
      alert(`يرجى ربط حساب ${platform} أولاً`);
      return;
    }

    setAutoPostSettings(prev => ({
      ...prev,
      platforms: {
        ...prev.platforms,
        [platform]: !prev.platforms[platform]
      }
    }));
  };

  const scheduleProductPost = (product) => {
    if (!autoPostSettings.enabled) {
      alert('يرجى تفعيل النشر التلقائي أولاً');
      return;
    }

    const enabledPlatforms = Object.entries(autoPostSettings.platforms)
      .filter(([_, enabled]) => enabled)
      .map(([platform]) => platform);

    if (enabledPlatforms.length === 0) {
      alert('يرجى تفعيل منصة واحدة على الأقل للنشر');
      return;
    }

    const post = {
      id: Date.now(),
      product: product,
      platforms: enabledPlatforms,
      scheduledTime: new Date(),
      status: 'pending'
    };

    setPostingQueue(prev => [...prev, post]);
    alert(`تم جدولة نشر المنتج على: ${enabledPlatforms.join(', ')}`);

    // Simulate posting
    setTimeout(() => {
      setPostingQueue(prev => prev.filter(p => p.id !== post.id));
      setScheduledPosts(prev => [...prev, { ...post, status: 'published' }]);
    }, 3000);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-.center">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-6"></div>
          <p className="text-xl font-semibold text-gray-700">جاري تحميل المنتجات الرائجة...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-md">
          <svg className="h-20 w-20 text-red-500 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">حدث خطأ</h2>
          <p className="text-gray-600 mb-6 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  const displayedProducts = getFilteredProducts();
  const currentProducts = getCurrentPageProducts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">تسجيل دخول المدير</h2>
              <p className="text-gray-600">أدخل كلمة المرور للوصول إلى لوحة التحكم</p>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">كلمة المرور</label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="أدخل كلمة المرور"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleAdminLogin}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200"
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => setShowAdminLogin(false)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-lg transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {showSocialIntegration && (
        <SocialMediaModal
          setShowSocialIntegration={setShowSocialIntegration}
          autoPostSettings={autoPostSettings}
          setAutoPostSettings={setAutoPostSettings}
          socialAccounts={socialAccounts}
          disconnectSocialAccount={disconnectSocialAccount}
          connectSocialAccount={connectSocialAccount}
          toggleAutoPost={toggleAutoPost}
          postingQueue={postingQueue}
          scheduledPosts={scheduledPosts}
        />
      )}

      {adminMode && (
        <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-2 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <span className="font-bold">وضع المسؤول مفعل</span>
            <button
              onClick={handleAdminLogout}
              className="bg-white text-red-600 px-4 py-1 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>
      )}

      <Header
        adminMode={adminMode}
        showStats={showStats}
        setShowStats={setShowStats}
        handleUpdateTrends={handleUpdateTrends}
        updating={updating}
        setShowSocialIntegration={setShowSocialIntegration}
        handleAdminLogout={handleAdminLogout}
        setShowAdminLogin={setShowAdminLogin}
      />

      {adminMode && (
        <AdminDashboard
          earnings={earnings}
          adminStats={adminStats}
          formatCurrency={formatCurrency}
          formatNumber={formatNumber}
          handleUpdateTrends={handleUpdateTrends}
          updating={updating}
        />
      )}

      {!adminMode && showStats && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <svg className="h-6 w-6 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              إحصائيات المنتجات
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg text-center">
                <p className="text-sm opacity-90">إجمالي المنتجات</p>
                <p className="text-3xl font-bold">{products.length}</p>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg text-center">
                <p className="text-sm opacity-90">متوسط نقاط الرواج</p>
                <p className="text-3xl font-bold">
                  {(products.reduce((sum, p) => sum + p.trend_score, 0) / products.length || 0).toFixed(1)}
                </p>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg text-center">
                <p className="text-sm opacity-90">أعلى نقاط رواج</p>
                <p className="text-3xl font-bold">
                  {Math.max(...products.map(p => p.trend_score)) || 0}
                </p>
              </div>
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-lg text-center">
                <p className="text-sm opacity-90">أكثر فئة شعبية</p>
                <p className="text-lg font-bold">
                  {Object.entries(products.reduce((acc, p) => {
                    acc[p.category] = (acc[p.category] || 0) + 1;
                    return acc;
                  }, {})).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {!adminMode && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <svg className="h-6 w-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              ملخص الأرباح
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm opacity-90">إجمالي الأرباح</p>
                    <p className="text-2xl font-bold">{formatCurrency(earnings.totalEarnings)}</p>
                  </div>
                  <svg className="h-8 w-8 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm opacity-90">الأرباح الشهرية</p>
                    <p className="text-2xl font-bold">{formatCurrency(earnings.monthlyEarnings)}</p>
                  </div>
                  <svg className="h-8 w-8 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm opacity-90">الأرباح المعلقة</p>
                    <p className="text-2xl font-bold">{formatCurrency(earnings.pendingEarnings)}</p>
                  </div>
                  <svg className="h-8 w-8 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm opacity-90">معدل التحويل</p>
                    <p className="text-2xl font-bold">{earnings.conversionRate}%</p>
                  </div>
                  <svg className="h-8 w-8 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filter={filter}
        setFilter={setFilter}
        getCategories={getCategories}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <p className="text-lg text-gray-600">
            عرض {currentProducts.length} من أصل {displayedProducts.length} منتج
          </p>
        </div>

        <ProductList
          currentProducts={currentProducts}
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
          setSearchTerm={setSearchTerm}
          setFilter={setFilter}
          setSortBy={setSortBy}
          socialAccounts={socialAccounts}
          setShowSocialIntegration={setShowSocialIntegration}
        />

        <Pagination
          displayedProducts={displayedProducts}
          productsPerPage={productsPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          getPageNumbers={getPageNumbers}
        />
      </div>

      <ProductDetailModal
        selectedProduct={selectedProduct}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        products={products}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        addToCompare={addToCompare}
        formatCurrency={formatCurrency}
        formatNumber={formatNumber}
        calculatePotentialEarnings={calculatePotentialEarnings}
        scheduleProductPost={scheduleProductPost}
      />

      {/* Compare Products Panel */}
      {compareProducts.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">مقارنة المنتجات ({compareProducts.length}/3)</h3>
              <button
                onClick={() => setCompareProducts([])}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 max-h-64 overflow-y-auto">
              {compareProducts.map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <img src={product.image} alt={product.name} className="h-10 w-10 rounded-lg object-cover" />
                    <div className="mr-3">
                      <h4 className="text-sm font-medium text-gray-800">{product.name}</h4>
                      <p className="text-xs text-gray-500">{formatCurrency(product.price)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCompare(product.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {compareProducts.length >= 2 && (
              <button
                onClick={() => {
                  alert('تم فتح صفحة مقارنة المنتجات!');
                }}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                مقارنة المنتجات المحددة
              </button>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="h-8 w-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center mr-3">
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-2 1.5-3 1.098-.926 2.549-1.5 4-1.5s2.401.574 4 1.5c1 1 1.5 2 1.5 3 1.621 0 2.5.5 2.5.5a3 3 0 01-5.879 1.12z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">منصة التسويق بالعمولة بالذكاء الاصطناعي</h3>
            </div>
            <p className="text-gray-500 mb-2">
              © {new Date().getFullYear()} جميع الحقوق محفوظة
            </p>
            <p className="text-sm text-gray-400">
              يتم تحديث التصنيفات تلقائيًا يوميًا باستخدام خوارزميات الذكاء الاصطناعي المتقدمة
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
