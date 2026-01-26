import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Send,
  CheckCircle,
  Instagram,
  Facebook,
  Globe
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    governorate: '',
    serviceType: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        governorate: '',
        serviceType: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="h-8 w-8" />,
      title: 'اتصل بنا',
      details: ['+965 552 11154', '+965 552 11155'],
      description: 'متاح 24/7 لخدمتكم',
      action: 'tel:+96555211154'
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: 'البريد الإلكتروني',
      details: ['alnilelazraq997@gmail.com'],
      description: 'استجابة سريعة خلال ساعات',
      action: 'mailto:alnilelazraq997@gmail.com'
    },
    
    {
      icon: <Instagram className="h-8 w-8" />,
      title: 'إنستجرام',
      details: ['@alnours_kuwait'],
      description: 'تابعنا للحصول على النصائح',
      action: 'https://instagram.com/alnours_kuwait'
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: 'نخدم جميع المحافظات',
      details: ['العاصمة، حولي، الفروانية', 'الجهراء، الأحمدي، مبارك الكبير'],
      description: 'خدمة منزلية في جميع المناطق',
      action: 'https://maps.app.goo.gl/Cqktf8Lm6SpDux986'
    },
    {
      icon: <Facebook className="h-8 w-8" />,
      title: 'فيسبوك',
      details: ['Alnawras Pest Control'],
      description: 'تابعنا على فيسبوك',
      action: 'https://www.facebook.com/share/1CMsddGB7U/?mibextid=wwXIfr'
    },
  ];

  const workingHours = [
    { day: 'جميع أيام الأسبوع', hours: '24 ساعة يوميًا' },
    { day: 'خدمة الطوارئ', hours: 'متاحة 24/7' }
  ];
  

  const governorates = [
    'العاصمة',
    'حولي', 
    'الفروانية',
    'الجهراء',
    'الأحمدي',
    'مبارك الكبير'
  ];

  const serviceTypes = [
    'مكافحة النمل والصراصير',
    'مكافحة بق الفراش',
    'مكافحة الفئران والقوارض',
    'مكافحة الأرضة',
    'مكافحة الحشرات الزاحفة',
    'مكافحة الحشرات الطائرة',
    'خدمة شاملة',
    'استشارة مجانية'
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
          <img 
                src="/images/logo.png"
                alt="شعار شركة النورس"
                className="h-16 w-auto md:h-26"
              />
          </div>
          <h1 className="text-5xl font-bold mb-4">اتصل بنا</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            نحن هنا لخدمتكم على مدار الساعة - تواصل معنا بأي طريقة تناسبك
          </p>
        </div>
      </header>

      {/* Contact Information */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              طرق التواصل معنا
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              اختر الطريقة الأنسب للتواصل معنا
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto text-green-600 mb-4">
                    {info.icon}
                  </div>
                  <CardTitle className="text-xl">{info.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="font-semibold text-gray-800 dark:text-white">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {info.description}
                  </p>
                  {info.action && (
                    <Button 
                    className="w-full" 
                    onClick={() => window.open(info.action, '_blank')}
                  >
                    تواصل الآن
                  </Button>
                  
                  
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-center">
                    احجز خدمتك الآن
                  </CardTitle>
                  <CardDescription className="text-center">
                    املأ النموذج وسنتواصل معك خلال دقائق
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="text-center py-8">
                      <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-green-600 mb-2">
                        تم إرسال طلبك بنجاح!
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        سنتواصل معك خلال 15 دقيقة
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">الاسم الكامل *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="أدخل اسمك الكامل"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">رقم الهاتف *</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+965 552 11154"
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="email">البريد الإلكتروني</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="example@email.com"
                        />
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="governorate">المحافظة *</Label>
                          <select
                            id="governorate"
                            name="governorate"
                            value={formData.governorate}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            required
                          >
                            <option value="">اختر المحافظة</option>
                            {governorates.map((gov, index) => (
                              <option key={index} value={gov}>{gov}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <Label htmlFor="serviceType">نوع الخدمة *</Label>
                          <select
                            id="serviceType"
                            name="serviceType"
                            value={formData.serviceType}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            required
                          >
                            <option value="">اختر نوع الخدمة</option>
                            {serviceTypes.map((service, index) => (
                              <option key={index} value={service}>{service}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="message">تفاصيل إضافية</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="اكتب أي تفاصيل إضافية عن المشكلة أو الخدمة المطلوبة"
                          rows={4}
                        />
                      </div>
                      
                      <Button type="submit" className="w-full btn-primary text-lg py-3">
                        <Send className="ml-2 h-5 w-5" />
                        إرسال الطلب
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {/* Map and Working Hours */}
            <div className="space-y-8">
              {/* Google Maps */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">موقعنا على الخريطة</CardTitle>
                  <CardDescription>
                    نخدم جميع محافظات الكويت
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-gray-500 mx-auto mb-2" />
                      <p className="text-gray-600 dark:text-gray-300">
                        خريطة تفاعلية لجميع مناطق الخدمة
                      </p>
                      <Button className="mt-4" onClick={() => window.open('https://maps.app.goo.gl/Cqktf8Lm6SpDux986', '_blank')}>
                        عرض على خرائط جوجل
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Working Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <Clock className="h-6 w-6 ml-2" />
                    ساعات العمل
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {workingHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                        <span className="font-medium text-gray-800 dark:text-white">
                          {schedule.day}
                        </span>
                        <span className="text-green-600 font-semibold">
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center text-green-700 dark:text-green-300">
                      <MessageCircle className="h-5 w-5 ml-2" />
                      <span className="font-semibold">خدمة الطوارئ</span>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                      متاح 24/7 للحالات الطارئة والمستعجلة
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Buttons */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">تواصل سريع</h2>
            <p className="text-xl opacity-90">
              للحصول على خدمة فورية، اختر إحدى الطرق التالية
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100 h-20 text-lg"
              onClick={() => window.open('tel:+96555211154')}
            >
              <Phone className="h-8 w-8 ml-3" />
              <div>
                <div className="font-bold">اتصال مباشر</div>
                <div className="text-sm opacity-75">+965 552 11154</div>
              </div>
            </Button>
            
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100 h-20 text-lg"
              onClick={() => window.open('https://wa.me/96555211154', '_blank')}
            >
              <MessageCircle className="h-8 w-8 ml-3" />
              <div>
                <div className="font-bold">واتساب</div>
                <div className="text-sm opacity-75">رسالة سريعة</div>
              </div>
            </Button>
            
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100 h-20 text-lg"
              onClick={() => window.open('mailto:alnilelazraq997@gmail.com')}
            >
              <Mail className="h-8 w-8 ml-3" />
              <div>
                <div className="font-bold">إيميل</div>
                <div className="text-sm opacity-75">alnilelazraq997@gmail.com</div>
              </div>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              الأسئلة الشائعة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              إجابات سريعة على أكثر الأسئلة شيوعاً
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                question: 'كم يستغرق وقت الخدمة؟',
                answer: 'يختلف حسب نوع الخدمة، عادة من ساعة إلى 4 ساعات للخدمة الشاملة.'
              },
              {
                question: 'هل المواد المستخدمة آمنة؟',
                answer: 'نعم، جميع المواد مرخصة من وزارة الصحة وآمنة للأطفال والحيوانات الأليفة.'
              },
              {
                question: 'ما هي مدة الضمان؟',
                answer: 'نقدم ضمان من شهرين إلى سنة كاملة حسب نوع الخدمة.'
              },
              {
                question: 'هل تقدمون خدمة طوارئ؟',
                answer: 'نعم، خدمة الطوارئ متاحة 24/7 لجميع محافظات الكويت.'
              },
              {
                question: 'كيف يتم تحديد السعر؟',
                answer: 'السعر يعتمد على نوع الخدمة، حجم المكان، ودرجة الإصابة.'
              },
              {
                question: 'هل يمكن الحجز في نفس اليوم؟',
                answer: 'نعم، نوفر خدمة الحجز في نفس اليوم حسب توفر المواعيد.'
              }
            ].map((faq, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-3 text-gray-800 dark:text-white">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
  );
};

export default Contact;
