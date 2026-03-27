import { MessageCircle, ChevronRight, X, Send } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function WhatsAppButton() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const phoneNumber = "9665XXXXXXXX"; 
  const whatsappUrl = (msg: string) => `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    window.open(whatsappUrl(inputValue), '_blank');
    setInputValue("");
  };

  const questions = [
    { en: "Check stock availability", ar: "التحقق من توفر المخزون" },
    { en: "Delivery time to my city", ar: "وقت التوصيل لمدينتي" },
    { en: "Installment options", ar: "خيارات التقسيط" },
  ];

  return (
    /* FIXED: Added pointer-events-none to the wrapper so it doesn't block the screen */
    <div className={`fixed bottom-6 z-50 flex flex-col items-end pointer-events-none ${language === 'ar' ? 'left-6' : 'right-6'}`}>
      
      {/* 1. The Pop-up Window */}
      <div className={`mb-3 transition-all duration-300 transform origin-bottom-right pointer-events-auto
        ${isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'}`}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-80 overflow-hidden flex flex-col">
          
          {/* Header with Welcome Message */}
          <div className="bg-[#25D366] p-5 text-white">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-base">Salman Traders</h4>
              <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 rounded-full p-1 transition-colors">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm font-medium leading-tight">
              {t('Chat with us 👋', 'تحدث معنا 👋')}
            </p>
            <p className="text-xs opacity-80 mt-1">{t('How can we help you today?', 'كيف يمكننا مساعدتك اليوم؟')}</p>
          </div>
          
          {/* FAQ Journal List */}
          <div className="p-4 space-y-2 bg-gray-50 max-h-60 overflow-y-auto">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
              {t('Frequently Asked', 'الأسئلة الشائعة')}
            </p>
            {questions.map((q, i) => (
              <a
                key={i}
                href={whatsappUrl(language === 'ar' ? q.ar : q.en)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-100 hover:border-[#25D366] hover:shadow-md transition-all text-xs font-medium"
              >
                <span>{language === 'ar' ? q.ar : q.en}</span>
                <ChevronRight size={14} className={language === 'ar' ? 'rotate-180' : ''} />
              </a>
            ))}
          </div>

          {/* Message Input Field */}
          <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t('Type your message...', 'اكتب رسالتك هنا...')}
              className="flex-grow bg-gray-100 border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-[#25D366] outline-none"
            />
            <button 
              type="submit"
              className="bg-[#25D366] text-white p-2 rounded-lg hover:bg-[#128C7E] transition-colors"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* 2. The Main Floating Icon */}
      {/* FIXED: Added pointer-events-auto here */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex items-center justify-center bg-[#25D366] text-white w-16 h-16 rounded-full shadow-2xl transition-all z-10 pointer-events-auto
          ${isOpen ? 'rotate-90' : 'hover:scale-110'}`}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} fill="currentColor" />}
        
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
        )}
      </button>
    </div>
  );
}