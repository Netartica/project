import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// TikTok SVG matched to Lucide's thin stroke style
const TikTokIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="w-5 h-5"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <footer className="bg-[#0f172a] text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* 1. Brand Section */}
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h3 className="text-white text-xl font-bold mb-4 tracking-tight">
              {t('SALMAN TRADERS', 'سلمان تريدرز')}
            </h3>
            <p className="mb-6 text-sm leading-relaxed opacity-80">
              {t(
                'Your trusted destination for premium home appliances and electronics in the Middle East.',
                'وجهتك الموثوقة للأجهزة المنزلية والإلكترونيات المتميزة في الشرق الأوسط.'
              )}
            </p>
            {/* Social Icons matching your reference image */}
            <div className="flex gap-5">
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook size={22} /></a>
              <a href="#" className="hover:text-pink-500 transition-colors"><Instagram size={22} /></a>
              <a href="#" className="hover:text-white transition-colors"><TikTokIcon /></a>
              <a href="#" className="hover:text-red-500 transition-colors"><Youtube size={22} /></a>
              <a href="#" className="hover:text-[#25D366] transition-colors"><MessageCircle size={22} /></a>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h4 className="text-white font-semibold mb-5">{t('Quick Links', 'روابط سريعة')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('About Us', 'من نحن')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('Track Order', 'تتبع الطلب')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('Shipping Info', 'معلومات الشحن')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('Privacy Policy', 'سياسة الخصوصية')}</a></li>
            </ul>
          </div>

          {/* 3. Categories */}
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h4 className="text-white font-semibold mb-5">{t('Categories', 'الفئات')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('Home Appliances', 'الأجهزة المنزلية')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('Electronics', 'الإلكترونيات')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('Smart Home', 'المنزل الذكي')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('Kitchenware', 'أدوات المطبخ')}</a></li>
            </ul>
          </div>

          {/* 4. Contact Info */}
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h4 className="text-white font-semibold mb-5">{t('Contact Info', 'معلومات الاتصال')}</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-blue-500" />
                <span>{t('Riyadh, Saudi Arabia', 'الرياض، المملكة العربية السعودية')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-blue-500" />
                <span dir="ltr">+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-blue-500" />
                <span className="hover:text-white cursor-pointer transition-colors">info@salmantraders.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright & Payments */}
        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-xs opacity-60 order-2 md:order-1">
            © 2026 {t('Salman Traders. All rights reserved.', 'سلمان تريدرز. جميع الحقوق محفوظة.')}
          </p>
          
          {/* Premium Payment Badges */}
          <div className="flex flex-wrap justify-center gap-3 order-1 md:order-2 grayscale hover:grayscale-0 transition-all duration-500">
            {/* mada */}
            <div className="bg-[#003476] px-3 py-1 rounded text-white font-bold text-[10px] tracking-widest uppercase">mada</div>
            
            {/* Apple Pay */}
            <div className="bg-white px-3 py-1 rounded text-black font-bold text-[10px] border border-gray-100 flex items-center">Apple Pay</div>
            
            {/* Mastercard */}
            <div className="bg-white px-3 py-1 rounded flex items-center gap-1.5 border border-gray-100">
              <div className="flex -space-x-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#EB001B]"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-[#F79E1B]"></div>
              </div>
              <span className="text-black font-extrabold text-[9px] uppercase tracking-tighter">mastercard</span>
            </div>

            {/* VISA */}
            <div className="bg-white px-3 py-1 rounded text-[#1A1F71] font-bold text-[10px] border border-gray-100 italic">VISA</div>
            
            {/* stc pay */}
            <div className="bg-[#4f2d7f] px-3 py-1 rounded text-white font-bold text-[10px] italic tracking-tighter">stc pay</div>
          </div>
        </div>
      </div>
    </footer>
  );
}