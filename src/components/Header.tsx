import { ShoppingCart, Heart, User, Search, Menu, Globe } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import AuthModal from './AuthModal';

export default function Header() {
  const { t, language, setLanguage } = useLanguage();
  const { user, signOut } = useAuth();
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="bg-gray-900 text-white py-2">
          <div className="container mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span>{t('Free Shipping on Orders Over $100', 'شحن مجاني للطلبات فوق 100 دولار')}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 hover:text-blue-400 transition"
              >
                <Globe size={16} />
                <span>{language === 'en' ? 'العربية' : 'English'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <button
              className="lg:hidden"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              <Menu size={24} />
            </button>

            <div className="text-2xl font-bold text-blue-600">
              {t('SALMAN TRADERS', 'سلمان تريدرز')}
            </div>

            <div className="flex-1 max-w-xl mx-8 hidden md:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('Search products...', 'ابحث عن المنتجات...')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
              </div>
            </div>

            <div className="flex items-center gap-4">
              {user ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 hover:text-blue-600 transition">
                    <User size={24} />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <button
                      onClick={signOut}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      {t('Sign Out', 'تسجيل الخروج')}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-2 hover:text-blue-600 transition"
                >
                  <User size={24} />
                </button>
              )}

              <button className="relative hover:text-blue-600 transition">
                <Heart size={24} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </button>

              <button className="relative hover:text-blue-600 transition">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          <nav className="hidden lg:flex items-center justify-center gap-8 mt-4 text-sm font-medium">
            <a href="#" className="hover:text-blue-600 transition">{t('Home', 'الرئيسية')}</a>
            <a href="#" className="hover:text-blue-600 transition">{t('Categories', 'الفئات')}</a>
            <a href="#" className="hover:text-blue-600 transition">{t('Deals', 'العروض')}</a>
            <a href="#" className="hover:text-blue-600 transition">{t('New Arrivals', 'وصل حديثاً')}</a>
            <a href="#" className="hover:text-blue-600 transition">{t('About Us', 'من نحن')}</a>
            <a href="#" className="hover:text-blue-600 transition">{t('Contact', 'اتصل بنا')}</a>
          </nav>

          {showMobileMenu && (
            <nav className="lg:hidden mt-4 py-4 border-t flex flex-col gap-3">
              <a href="#" className="hover:text-blue-600 transition">{t('Home', 'الرئيسية')}</a>
              <a href="#" className="hover:text-blue-600 transition">{t('Categories', 'الفئات')}</a>
              <a href="#" className="hover:text-blue-600 transition">{t('Deals', 'العروض')}</a>
              <a href="#" className="hover:text-blue-600 transition">{t('New Arrivals', 'وصل حديثاً')}</a>
              <a href="#" className="hover:text-blue-600 transition">{t('About Us', 'من نحن')}</a>
              <a href="#" className="hover:text-blue-600 transition">{t('Contact', 'اتصل بنا')}</a>
            </nav>
          )}
        </div>
      </header>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </>
  );
}
