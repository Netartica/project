import { Truck, Shield, CreditCard, Headphones } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Features() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Truck,
      title: t('Free Shipping', 'شحن مجاني'),
      description: t('On orders over $100', 'للطلبات فوق 100 دولار'),
    },
    {
      icon: Shield,
      title: t('Secure Payment', 'دفع آمن'),
      description: t('100% secure transactions', 'معاملات آمنة 100%'),
    },
    {
      icon: CreditCard,
      title: t('Easy Returns', 'إرجاع سهل'),
      description: t('30-day return policy', 'سياسة إرجاع 30 يومًا'),
    },
    {
      icon: Headphones,
      title: t('24/7 Support', 'دعم على مدار الساعة'),
      description: t('Customer support anytime', 'دعم العملاء في أي وقت'),
    },
  ];

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="bg-blue-600 text-white p-3 rounded-lg">
                <feature.icon size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
