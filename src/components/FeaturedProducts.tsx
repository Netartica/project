import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function FeaturedProducts() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const featured = [
    { 
      id: 101, 
      name: { en: "Premium Home Cinema", ar: "سينما منزلية فاخرة" }, 
      price: 5400, 
      // Updated to a more reliable high-res tech image
      image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1000&auto=format&fit=crop",
      isLarge: true,
      rating: 5
    },
    { 
      id: 102, 
      name: { en: "Smart Air Purifier", ar: "منقي هواء ذكي" }, 
      price: 1100, 
      image: "https://images.unsplash.com/photo-1585771724684-2626cfbb0315?q=80&w=500&auto=format&fit=crop",
      rating: 4
    },
    { 
      id: 103, 
      name: { en: "Barista Coffee Machine", ar: "ماكينة قهوة باريستا" }, 
      price: 899, 
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=500&auto=format&fit=crop",
      rating: 5
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className={`text-2xl font-black mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
          {t('Featured Offers', 'عروض مختارة')}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((item) => (
            <div 
              key={item.id} 
              className={`relative group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500 
                ${item.isLarge ? 'col-span-2 row-span-1 md:row-span-2' : ''}`}
            >
              {/* Image Container with Fallback Background */}
              <div className={`relative w-full bg-gray-200 ${item.isLarge ? 'h-64 md:h-full' : 'aspect-square'}`}>
                <img 
                  src={item.image} 
                  alt={isRTL ? item.name.ar : item.name.en}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  /* Error handling: if image fails, show a placeholder */
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560393464-5c69a73c5770?q=80&w=500&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              </div>

              {/* Content Overlay */}
              <div className={`p-4 ${item.isLarge ? 'absolute bottom-0 left-0 right-0 text-white' : 'bg-white text-gray-900 relative'}`}>
                <div className="flex justify-between items-end">
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${item.isLarge ? 'text-blue-400' : 'text-blue-600'}`}>
                      {t('Featured', 'مميز')}
                    </p>
                    <h3 className={`font-bold ${item.isLarge ? 'text-xl md:text-2xl leading-tight' : 'text-sm'}`}>
                      {isRTL ? item.name.ar : item.name.en}
                    </h3>
                    
                    <div className={`flex items-center gap-0.5 mt-1 ${isRTL ? 'justify-end' : ''}`}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className={i < item.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                      ))}
                    </div>

                    <p className="font-black mt-2 text-lg">
                      {item.price} <span className="text-[10px] font-normal">SAR</span>
                    </p>
                  </div>
                  <button className="bg-blue-600 p-2.5 rounded-full hover:bg-blue-700 transition-colors shadow-lg">
                    <ShoppingCart size={item.isLarge ? 22 : 18} className="text-white" />
                  </button>
                </div>
              </div>

              <button className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-all">
                <Heart size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}