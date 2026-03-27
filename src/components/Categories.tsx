import { useEffect, useState } from 'react';
import { supabase, Category } from '../lib/supabase';
import { useLanguage } from '../contexts/LanguageContext';

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const { language, t } = useLanguage();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .is('parent_id', null);

    if (!error && data) {
      setCategories(data);
    }
  };

  return (
    <div className="py-12">
      <h2 className="text-3xl font-bold mb-8 text-center">{t('Shop by Category', 'تسوق حسب الفئة')}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition-shadow cursor-pointer group"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
              <img
                src={category.image_url || ''}
                alt={language === 'ar' ? category.name_ar : category.name_en}
                className="w-8 h-8 object-cover"
              />
            </div>
            <h3 className="font-semibold text-sm">
              {language === 'ar' ? category.name_ar : category.name_en}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
