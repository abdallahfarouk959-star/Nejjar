import React, { useState, useEffect } from 'react';
import { Calendar, Sparkles, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface ConsultationFormProps {
  lang: Language;
  prefilledInterest: string;
  setPrefilledInterest: (val: string) => void;
}

export default function ConsultationForm({
  lang,
  prefilledInterest,
  setPrefilledInterest,
}: ConsultationFormProps) {
  const t = TRANSLATIONS[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('none');
  const [message, setMessage] = useState('');
  
  // حالة جديدة لتخزين الأخطاء
  const [errors, setErrors] = useState({ name: '', email: '', phone: '' });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Update interest if prefilled value changes from clicking catalog
  useEffect(() => {
    if (prefilledInterest) {
      setInterest(prefilledInterest);
    }
  }, [prefilledInterest]);

  // دالة التحقق من صحة البيانات
  const validateForm = () => {
    let isValid = true;
    let newErrors = { name: '', email: '', phone: '' };

    // التحقق من الاسم
    if (!name.trim()) {
      newErrors.name = lang === 'ar' ? 'الاسم مطلوب' : 'Name is required';
      isValid = false;
    }

    // التحقق من الإيميل
    if (!email.trim()) {
      newErrors.email = lang === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = lang === 'ar' ? 'بريد إلكتروني غير صحيح' : 'Invalid email format';
      isValid = false;
    }

    // التحقق من رقم التليفون
    const phoneRegex = /^[0-9\-\+\s]{9,15}$/;
    if (!phone.trim()) {
      newErrors.phone = lang === 'ar' ? 'رقم الهاتف مطلوب' : 'Phone is required';
      isValid = false;
    } else if (!phoneRegex.test(phone)) {
      newErrors.phone = lang === 'ar' ? 'رقم الهاتف غير صحيح' : 'Invalid phone number';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // لو البيانات مش صحيحة، وقف الإرسال
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate luxury API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form fields
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setPrefilledInterest('');
      
      // Auto dismiss success screen after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 6000);
    }, 1500);
  };

  const collectionOptions = [
    { value: 'none', label: lang === 'ar' ? 'حدد المجموعة التي تثير اهتمامك...' : 'Select a collection of interest...' },
    { value: 'Sands of Arabia Bed Suite', label: lang === 'ar' ? 'جناح سرير رمال الجزيرة الوجيه' : 'Sands of Arabia Bed Suite' },
    { value: 'Oasis Oak Wardrobe', label: lang === 'ar' ? 'خزانة واحة البلوط الفخمة' : 'Oasis Oak Wardrobe' },
    { value: 'Dune Walnut Coffee Table Set', label: lang === 'ar' ? 'مجموعة طاولات قهوة كثبان الجوز' : 'Dune Walnut Coffee Table Set' },
    { value: 'Diwan Minimalist Sofa Base', label: lang === 'ar' ? 'قاعدة ديوان الخشبية المودرن' : 'Diwan Minimalist Sofa Base' },
    { value: 'The Najjar Heritage Dining Table', label: lang === 'ar' ? 'طاولة طعام نجار التراثية الراقية' : 'The Najjar Heritage Dining Table' },
    { value: 'Palmyra Round Dining Table', label: lang === 'ar' ? 'طاولة طعام تدمر الدائرية الفخمة' : 'Palmyra Round Dining Table' },
    { value: 'Bespoke / Custom Commission', label: lang === 'ar' ? 'تفصيل خاص / عمولة مخصصة بالكامل' : 'Bespoke / Custom Commission' },
  ];

  return (
    <section
      id="consultation"
      className="py-24 md:py-32 bg-[#1A1A1A] text-[#FDFCF8] relative overflow-hidden border-t border-[#A67C52]/10"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Dynamic luxury structural lines */}
      <div className="absolute inset-0 opacity-10 z-0 pointer-events-none select-none">
        <div className="absolute top-0 right-1/3 w-[1px] h-full bg-[#A67C52]"></div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#A67C52]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14" id="consult-header">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#A67C52]/10 border border-[#A67C52]/30 rounded-none text-[#A67C52]">
            <Calendar className="w-3.5 h-3.5" />
            <span className={`text-[10px] tracking-widest uppercase font-semibold ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
              {lang === 'ar' ? 'حجز موعد واستشارة' : 'Private Concierge'}
            </span>
          </div>
          <h2 className={`text-3xl md:text-4xl text-[#FDFCF8] font-extrabold ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
            {t.consultTitle}
          </h2>
          <p className={`text-neutral-400 text-sm max-w-2xl mx-auto leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
            {t.consultSubtitle}
          </p>
        </div>

        {/* Contact/Consultation card layout */}
        <div className="bg-[#1e1e1c] border border-[#A67C52]/20 p-8 sm:p-12 shadow-2xl relative min-h-[500px] rounded-none" id="consult-form-container">
          
          {isSuccess ? (
            /* Success Feedback Animation Overlay */
            <div className="absolute inset-0 bg-[#1e1e1c] flex flex-col items-center justify-center text-center p-8 z-20 animate-fade-in" id="consult-success-card">
              <CheckCircle2 className="w-16 h-16 text-[#A67C52] animate-pulse mb-6" />
              <h3 className={`text-2xl font-bold text-[#FDFCF8] mb-3 ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                {lang === 'ar' ? 'تم استلام طلبك بنجاح' : 'Request Received'}
              </h3>
              <p className={`text-neutral-300 max-w-md mx-auto text-sm leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
                {t.formSuccess}
              </p>
              <button
                onClick={() => setIsSuccess(false)}
                className={`mt-8 px-6 py-2 border border-[#A67C52]/40 text-[#A67C52] hover:bg-[#A67C52] hover:text-[#1A1A1A] transition-all duration-300 text-xs font-semibold cursor-pointer rounded-none ${
                  lang === 'ar' ? 'font-arabic' : 'font-sans tracking-widest uppercase'
                }`}
              >
                {lang === 'ar' ? 'الرجوع للاستمارة' : 'Back to Form'}
              </button>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name Input */}
              <div className="space-y-1.5">
                <label className={`block text-xs text-neutral-400 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.formName} <span className="text-[#A67C52]">*</span>
                </label>
                <input
                  type="text"
                  placeholder={lang === 'ar' ? 'عبدالله فاروق...' : 'John Doe...'}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({...errors, name: ''});
                  }}
                  className={`w-full bg-[#1A1A1A] border ${errors.name ? 'border-red-500/50' : 'border-neutral-700'} focus:border-[#A67C52] text-[#FDFCF8] p-3 text-sm focus:outline-hidden transition-colors rounded-none placeholder-neutral-500`}
                  id="consult-input-name"
                />
                {errors.name && (
                  <div className="flex items-center gap-1 text-red-500 text-xs mt-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.name}</span>
                  </div>
                )}
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label className={`block text-xs text-neutral-400 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.formEmail} <span className="text-[#A67C52]">*</span>
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({...errors, email: ''});
                  }}
                  className={`w-full bg-[#1A1A1A] border ${errors.email ? 'border-red-500/50' : 'border-neutral-700'} focus:border-[#A67C52] text-[#FDFCF8] p-3 text-sm focus:outline-hidden transition-colors rounded-none placeholder-neutral-500`}
                  id="consult-input-email"
                />
                {errors.email && (
                  <div className="flex items-center gap-1 text-red-500 text-xs mt-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              {/* Phone Input */}
              <div className="space-y-1.5">
                <label className={`block text-xs text-neutral-400 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.formPhone} <span className="text-[#A67C52]">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+20 100 123 4567"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({...errors, phone: ''});
                  }}
                  className={`w-full bg-[#1A1A1A] border ${errors.phone ? 'border-red-500/50' : 'border-neutral-700'} focus:border-[#A67C52] text-[#FDFCF8] p-3 text-sm focus:outline-hidden transition-colors rounded-none placeholder-neutral-500`}
                  id="consult-input-phone"
                  dir="ltr"
                />
                {errors.phone && (
                  <div className={`flex items-center gap-1 text-red-500 text-xs mt-1 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.phone}</span>
                  </div>
                )}
              </div>

              {/* Collection Dropdown */}
              <div className="space-y-1.5">
                <label className={`block text-xs text-neutral-400 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.formInterest}
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-neutral-700 focus:border-[#A67C52] text-[#FDFCF8] p-3 text-sm focus:outline-hidden transition-colors rounded-none cursor-pointer"
                  id="consult-select-interest"
                >
                  {collectionOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-[#1e1e1c]">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Custom Message input */}
            <div className="space-y-1.5">
              <label className={`block text-xs text-neutral-400 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                {t.formMessage}
              </label>
              <textarea
                rows={4}
                placeholder={lang === 'ar' ? 'اكتب تطلعاتك للمساحة والمقاسات المفضلة لديك...' : 'Describe your custom requests, timeline, or wood preference...'}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-neutral-700 focus:border-[#A67C52] text-[#FDFCF8] p-3 text-sm focus:outline-hidden transition-colors rounded-none placeholder-neutral-500 resize-none"
                id="consult-textarea-message"
              ></textarea>
            </div>

            {/* Submit button */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full sm:w-auto px-8 py-4 bg-[#A67C52] text-[#1A1A1A] hover:bg-[#FDFCF8] hover:text-[#1A1A1A] disabled:opacity-50 transition-all duration-500 flex items-center justify-center gap-2 font-bold cursor-pointer border border-[#A67C52] hover:border-[#FDFCF8] rounded-none ${
                  lang === 'ar' ? 'font-arabic text-sm' : 'font-sans text-xs tracking-widest uppercase'
                }`}
                id="consult-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neutral-900 border-t-transparent rounded-full animate-spin"></div>
                    <span>{lang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>
                  </>
                ) : (
                  <>
                    <span>{t.formSubmit}</span>
                    <Send className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </>
                )}
              </button>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
}