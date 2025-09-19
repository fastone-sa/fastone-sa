import React from 'react';

const SocialMediaModal = ({
  setShowSocialIntegration,
  autoPostSettings,
  setAutoPostSettings,
  socialAccounts,
  disconnectSocialAccount,
  connectSocialAccount,
  toggleAutoPost,
  postingQueue,
  scheduledPosts,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">ربط الحسابات الاجتماعية</h2>
            <button
              onClick={() => setShowSocialIntegration(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Auto Post Settings */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-800">النشر التلقائي</h3>
                <p className="text-sm text-gray-600">تفعيل النشر التلقائي للمنتجات الجديدة</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoPostSettings.enabled}
                  onChange={(e) => setAutoPostSettings(prev => ({ ...prev, enabled: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>

          {/* Social Accounts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* YouTube */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold text-gray-800">يوتيوب</h3>
                    {socialAccounts.youtube.connected && (
                      <p className="text-sm text-gray-600">{socialAccounts.youtube.username}</p>
                    )}
                  </div>
                </div>
                {socialAccounts.youtube.connected ? (
                  <button
                    onClick={() => disconnectSocialAccount('youtube')}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    فصل
                  </button>
                ) : (
                  <button
                    onClick={() => connectSocialAccount('youtube')}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    ربط
                  </button>
                )}
              </div>

              {socialAccounts.youtube.connected && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">النشر التلقائي</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoPostSettings.platforms.youtube}
                      onChange={() => toggleAutoPost('youtube')}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              )}
            </div>

            {/* Instagram */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold text-gray-800">إنستغرام</h3>
                    {socialAccounts.instagram.connected && (
                      <p className="text-sm text-gray-600">@{socialAccounts.instagram.username}</p>
                    )}
                  </div>
                </div>
                {socialAccounts.instagram.connected ? (
                  <button
                    onClick={() => disconnectSocialAccount('instagram')}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    فصل
                  </button>
                ) : (
                  <button
                    onClick={() => connectSocialAccount('instagram')}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    ربط
                  </button>
                )}
              </div>

              {socialAccounts.instagram.connected && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">النشر التلقائي</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoPostSettings.platforms.instagram}
                      onChange={() => toggleAutoPost('instagram')}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              )}
            </div>

            {/* TikTok */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold text-gray-800">تيك توك</h3>
                    {socialAccounts.tiktok.connected && (
                      <p className="text-sm text-gray-600">@{socialAccounts.tiktok.username}</p>
                    )}
                  </div>
                </div>
                {socialAccounts.tiktok.connected ? (
                  <button
                    onClick={() => disconnectSocialAccount('tiktok')}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    فصل
                  </button>
                ) : (
                  <button
                    onClick={() => connectSocialAccount('tiktok')}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    ربط
                  </button>
                )}
              </div>

              {socialAccounts.tiktok.connected && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">النشر التلقائي</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoPostSettings.platforms.tiktok}
                      onChange={() => toggleAutoPost('tiktok')}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              )}
            </div>

            {/* Facebook */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold text-gray-800">فيسبوك</h3>
                    {socialAccounts.facebook.connected && (
                      <p className="text-sm text-gray-600">{socialAccounts.facebook.pageName}</p>
                    )}
                  </div>
                </div>
                {socialAccounts.facebook.connected ? (
                  <button
                    onClick={() => disconnectSocialAccount('facebook')}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    فصل
                  </button>
                ) : (
                  <button
                    onClick={() => connectSocialAccount('facebook')}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    ربط
                  </button>
                )}
              </div>

              {socialAccounts.facebook.connected && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">النشر التلقائي</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoPostSettings.platforms.facebook}
                      onChange={() => toggleAutoPost('facebook')}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Posting Queue */}
          {postingQueue.length > 0 && (
            <div className="mt-6">
              <h3 className="font-bold text-gray-800 mb-3">قائمة النشر</h3>
              <div className="space-y-2">
                {postingQueue.map(post => (
                  <div key={post.id} className="bg-blue-50 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-medium">{post.product.name}</p>
                      <p className="text-sm text-gray-600">ينشر على: {post.platforms.join(', ')}</p>
                    </div>
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 ml-2"></div>
                      <span className="text-sm text-blue-600">قيد النشر...</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Scheduled Posts */}
          {scheduledPosts.length > 0 && (
            <div className="mt-6">
              <h3 className="font-bold text-gray-800 mb-3">المنشورات المنشورة</h3>
              <div className="space-y-2">
                {scheduledPosts.map(post => (
                  <div key={post.id} className="bg-green-50 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-medium">{post.product.name}</p>
                      <p className="text-sm text-gray-600">منشور على: {post.platforms.join(', ')}</p>
                    </div>
                    <span className="text-sm text-green-600">✓ منشور</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SocialMediaModal;
