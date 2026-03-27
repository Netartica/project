import { useLanguage } from '../contexts/LanguageContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Hero() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const slides = [
    {
      en: { title: "Premium Electronics", desc: "Discover the latest technology from top global brands.", subtitle: "Bestsellers from $99" },
      ar: { title: "الأجهزة الإلكترونية المتميزة", desc: "اكتشف أحدث التقنيات من أفضل العلامات التجارية العالمية.", subtitle: "الأكثر مبيعاً من 370 ر.س" },
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=1600",
    },
    {
      en: { title: "Smart Home Living", desc: "Control your world with integrated smart home solutions.", subtitle: "Up to 40% Off" },
      ar: { title: "حياة منزلية ذكية", desc: "تحكم في عالمك مع حلول المنزل الذكي المتكاملة.", subtitle: "خصم حتى 40%" },
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1600",
    },
    {
      en: { title: "Modern Kitchen", desc: "Elevate your cooking experience with pro-grade tools.", subtitle: "New Arrivals" },
      ar: { title: "المطبخ الحديث", desc: "ارتقِ بتجربة الطهي الخاصة بك مع أدوات احترافية.", subtitle: "وصل حديثاً" },
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1600",
    }
  ];

  return (
    <div className="w-full relative group">
      <Swiper
        dir={isRTL ? 'rtl' : 'ltr'}
        key={language}
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{
          prevEl: '.hero-prev',
          nextEl: '.hero-next',
        }}
        pagination={{ 
          clickable: true,
          el: '.hero-pagination' 
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-[450px] md:h-[550px] lg:h-[650px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div 
              className="relative h-full w-full flex items-center justify-center bg-cover bg-center text-center px-4"
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.4), rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url(${slide.image})` 
              }}
            >
              <div className="max-w-4xl text-white">
                <h1 className="text-4xl md:text-7xl font-black mb-4 leading-tight tracking-tight drop-shadow-2xl">
                  {isRTL ? slide.ar.title : slide.en.title}
                </h1>
                <p className="text-lg md:text-2xl mb-8 font-medium text-gray-100 drop-shadow-lg">
                  {isRTL ? slide.ar.desc : slide.en.desc}
                </p>
                
                {/* Reference-style yellow badge */}
                <div className="inline-block bg-yellow-400 text-black px-8 py-3 rounded-lg font-bold text-lg mb-8 shadow-xl">
                   {isRTL ? slide.ar.subtitle : slide.en.subtitle}
                </div>

                <div>
                  <button className="bg-blue-600 text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all transform hover:scale-105">
                    {t('Shop Now', 'تسوق الآن')}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Arrows - Full Width Positioning */}
      <button className={`hero-prev absolute top-1/2 -translate-y-1/2 z-30 w-14 h-14 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-2xl text-gray-900 hover:bg-white transition-all
        ${isRTL ? 'right-6' : 'left-6'}`}>
        <ChevronLeft size={32} className={isRTL ? 'rotate-180' : ''} strokeWidth={2.5} />
      </button>

      <button className={`hero-next absolute top-1/2 -translate-y-1/2 z-30 w-14 h-14 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-2xl text-gray-900 hover:bg-white transition-all
        ${isRTL ? 'left-6' : 'right-6'}`}>
        <ChevronRight size={32} className={isRTL ? 'rotate-180' : ''} strokeWidth={2.5} />
      </button>

      {/* Pagination - Positioned at bottom center of the image */}
      <div className="hero-pagination absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-3" />

      <style>{`
        .hero-pagination .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5) !important;
          opacity: 1;
          width: 10px;
          height: 10px;
          border: 1px solid rgba(0,0,0,0.1);
        }
        .hero-pagination .swiper-pagination-bullet-active {
          background: #fff !important;
          width: 35px;
          border-radius: 5px;
          transition: width 0.4s ease;
        }
      `}</style>
    </div>
  );
}