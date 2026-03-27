import { ShoppingCart, Eye, Star, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

export default function NewArrivals() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const newProducts = [
    { id: 1, name: { en: "Smart Watch", ar: "ساعة ذكية" }, price: 1299, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300" },
    { id: 2, name: { en: "Headphones", ar: "سماعات" }, price: 850, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300" },
    { id: 3, name: { en: "Laptop", ar: "لابتوب" }, price: 4200, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300" },
    { id: 4, name: { en: "Camera", ar: "كاميرا" }, price: 3100, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300" },
    { id: 5, name: { en: "Speaker", ar: "مكبر صوت" }, price: 450, image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=300" },
    { id: 6, name: { en: "Tablet", ar: "تابلت" }, price: 1800, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300" },
    { id: 7, name: { en: "Drone", ar: "طائرة درون" }, price: 2500, image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=300" },
    { id: 8, name: { en: "Smart TV", ar: "تلفزيون ذكي" }, price: 3500, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300" },
  ];

  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className={`flex justify-between items-center mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <h2 className="text-xl md:text-2xl font-black text-gray-900">{t('New Arrivals', 'وصل حديثاً')}</h2>
          <div className="hidden md:flex gap-2">
            <button className="nav-prev-arrival p-2 rounded-full border border-gray-200 hover:bg-blue-600 hover:text-white transition-all">
              <ChevronLeft size={18} className={isRTL ? 'rotate-180' : ''} />
            </button>
            <button className="nav-next-arrival p-2 rounded-full border border-gray-200 hover:bg-blue-600 hover:text-white transition-all">
              <ChevronRight size={18} className={isRTL ? 'rotate-180' : ''} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{ prevEl: '.nav-prev-arrival', nextEl: '.nav-next-arrival' }}
          spaceBetween={10}
          dir={isRTL ? 'rtl' : 'ltr'}
          key={language}
          breakpoints={{
            320: { slidesPerView: 3, spaceBetween: 8 },
            1024: { slidesPerView: 7, spaceBetween: 15 },
          }}
          className="!pb-12"
        >
          {newProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="group flex flex-col h-full relative">
                
                {/* Image & Action Layer */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-50 mb-2 border border-gray-100">
                  <img 
                    src={product.image} 
                    alt={isRTL ? product.name.ar : product.name.en} 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Wishlist Heart - Always Visible */}
                  <button className="absolute top-1.5 right-1.5 z-20 p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 shadow-sm transition-colors">
                    <Heart size={14} />
                  </button>

                  {/* Desktop Hover / Mobile Tap Actions */}
                  {/* We use md:opacity-0 so they are hidden on desktop until hover, 
                      but visible or easily triggered on mobile */}
                  <div className="absolute inset-0 bg-black/10 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 z-10">
                    <button className="bg-white p-2 rounded-full text-blue-600 shadow-md active:scale-95 transition-transform">
                      <ShoppingCart size={14} />
                    </button>
                    <button className="bg-white p-2 rounded-full text-gray-700 shadow-md active:scale-95 transition-transform">
                      <Eye size={14} />
                    </button>
                  </div>
                </div>

                {/* Info Section */}
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h3 className="font-bold text-gray-800 text-[10px] leading-tight line-clamp-1">
                    {isRTL ? product.name.ar : product.name.en}
                  </h3>
                  <div className={`flex items-center gap-0.5 mt-0.5 ${isRTL ? 'justify-end' : ''}`}>
                    <Star size={8} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-[8px] text-gray-400">4.8</span>
                  </div>
                  <p className="text-[11px] font-black text-blue-600 mt-0.5">
                    {product.price} <span className="text-[8px] font-normal">SAR</span>
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}