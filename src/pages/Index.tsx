import SocialLinks from "@/components/SocialLinks";
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin, Shield, Clock, CheckCircle, Star, Menu, X, Sun, Moon, User } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Index = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const services = [
    { title: 'مكافحة النمل والصراصير', icon: '🐜', description: 'حلول فعالة للقضاء على النمل والصراصير نهائياً' },
    { title: 'مكافحة بق الفراش', icon: '🛏️', description: 'تطهير شامل للمراتب والأثاث من بق الفراش' },
    { title: 'مكافحة الفئران والقوارض', icon: '🐭', description: 'إبادة آمنة وفعالة للفئران والقوارض' },
    { title: 'مكافحة الأرضة', icon: '🏠', description: 'حماية المباني من أضرار الأرضة والنمل الأبيض' },
    { title: 'مكافحة الحشرات الزاحفة', icon: '🦗', description: 'القضاء على جميع أنواع الحشرات الزاحفة' },
    { title: 'مكافحة الحشرات الطائرة', icon: '🦟', description: 'حلول متقدمة لمكافحة الذباب والبعوض' },
  ];

  const governorates = [
    { name: 'العاصمة', description: 'خدمات شاملة في قلب الكويت' },
    { name: 'حولي', description: 'تغطية كاملة للمناطق السكنية' },
    { name: 'الفروانية', description: 'حلول متخصصة للمجمعات السكنية' },
    { name: 'الجهراء', description: 'خبرة في البيئة الصحراوية' },
    { name: 'الأحمدي', description: 'خدمات للمناطق الصناعية والسكنية' },
    { name: 'مبارك الكبير', description: 'حلول حديثة للمناطق الجديدة' },
  ];

  const features = [
    { icon: <Shield className="h-8 w-8" />, title: 'مواد آمنة ومرخصة', description: 'نستخدم مبيدات معتمدة وآمنة للأطفال والبيئة' },
    { icon: <Clock className="h-8 w-8" />, title: 'خدمة سريعة', description: 'استجابة فورية وخدمة في نفس اليوم' },
    { icon: <CheckCircle className="h-8 w-8" />, title: 'ضمان شامل', description: 'ضمان على جميع خدماتنا مع متابعة مستمرة' },
    { icon: <Star className="h-8 w-8" />, title: 'خبرة محلية', description: 'فهم عميق لطبيعة المناخ الكويتي' },
  ];

  const Navigation = ({ mobile = false }) => (
    <nav className={`${mobile ? 'flex flex-col space-y-4' : 'hidden md:flex space-x-8 space-x-reverse'}`}>
      <a href="#home" className="text-white hover:text-green-200 transition-colors font-medium">الرئيسية</a>
      <Link to="/about" className="text-white hover:text-green-200 transition-colors font-medium">من نحن</Link>
      <Link to="/services" className="text-white hover:text-green-200 transition-colors font-medium">الخدمات</Link>
      <a href="#governorates" className="text-white hover:text-green-200 transition-colors font-medium">المحافظات</a>
      <Link to="/contact" className="text-white hover:text-green-200 transition-colors font-medium">اتصل بنا</Link>
      <Link to="/login" className="text-white hover:text-green-200 transition-colors font-medium">تسجيل الدخول</Link>
    </nav>
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <img 
                src="./images/WhatsApp Image 2026-01-12 at 1.51.59 AM.jpeg" 
                alt="شعار شركة النورس"
                className="h-16 w-auto md:h-20"
              />
              <div className="hidden md:block text-sm opacity-90">مكافحة الحشرات والقوارض</div>
            </div>
            
            <Navigation />
            
            <div className="flex items-center space-x-4 space-x-reverse">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleDarkMode}
                className="text-white hover:bg-white/20"
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/20">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-green-700 text-white border-green-600">
                  <div className="py-6">
                    <Navigation mobile />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <section id="home" className="relative bg-gradient-to-br from-green-600 via-green-700 to-blue-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-right">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">
                شركة النورس
                <span className="block text-3xl md:text-4xl mt-2 text-green-200">
                  لمكافحة الحشرات والقوارض
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-95">
                خدمات مكافحة وتعقيم شاملة في جميع محافظات الكويت
                <span className="block mt-2 text-lg">
                  نفهم التحديات الفريدة التي تفرضها بيئة الكويت
                </span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" className="btn-primary text-lg px-8 py-4">
                  <Phone className="ml-2 h-5 w-5" />
                  اتصل الآن
                </Button>
                <Button size="lg" variant="outline" className="btn-secondary text-lg px-8 py-4">
                  احجز خدمتك
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="./images/Blue and White Modern Pest Control Business Instagram Post.png" 
                alt="خدمات مكافحة الحشرات المتخصصة"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-4 -right-4 bg-white text-green-600 p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm">خدمة مستمرة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              خبرة يمكنك الاعتماد عليها
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              في مواجهة الآفات، لا يكفي العلاج العشوائي، بل الخبرة هي الفارق الحقيقي.
              في بيئة الكويت الفريدة، نطبق حلولاً مدروسة تحقق نتائج دائمة.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="./images/صورة واتساب بتاريخ 2025-12-20 في 23.50.34_a3dcc8ff.jpg" 
                alt="عامل شركة النورس يقوم برش المبيدات"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-green-600">رؤيتنا</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  أن نكون الشركة الرائدة في مجال مكافحة الحشرات في الكويت، 
                  نقدم حلولاً آمنة ومضمونة تضمن بيئة صحية خالية من الآفات.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-blue-600">رسالتنا</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  نحن نقدم حلول مكافحة شاملة وآمنة، تضمن لك بيئة نظيفة وصحية 
                  خالية من الحشرات والقوارض على المدى الطويل.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              لماذا يختارنا العملاء؟
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              لأن راحتكم تستحق الأفضل، نتميز بـ:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow hover-lift">
                <CardHeader>
                  <div className="mx-auto text-green-600 mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              خدماتنا المتخصصة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              مكافحة تامة وشاملة لكل مكان
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow hover-lift">
                <CardHeader>
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {service.description}
                  </CardDescription>
                  <Button className="w-full btn-primary">
                    اطلب الخدمة
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 bg-green-600 text-white p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">مميزات خدماتنا</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                <p>القضاء على أسباب تكاثر الحشرات</p>
              </div>
              <div>
                <Shield className="h-8 w-8 mx-auto mb-2" />
                <p>متابعة وضمان شامل</p>
              </div>
              <div>
                <Clock className="h-8 w-8 mx-auto mb-2" />
                <p>خدمة سريعة ومضمونة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="governorates" className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              تغطية شاملة لجميع محافظات الكويت
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              خبرة محلية عميقة في كل منطقة
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {governorates.map((gov, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl text-center">{gov.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-base mb-4">
                    {gov.description}
                  </CardDescription>
                  <Button variant="outline" className="w-full">
                    عرض المزيد
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img 
                  src="./images/WhatsApp Image 2026-01-12 at 1.51.59 AM.jpeg" 
                  alt="شعار شركة النورس"
                  className="h-12 w-auto filter brightness-0 invert ml-3"
                />
              </div>
              <p className="text-gray-300 leading-relaxed">
                شركة رائدة في مكافحة الحشرات والقوارض في الكويت، 
                نقدم حلولاً آمنة ومضمونة.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-gray-300">
                <li>مكافحة النمل والصراصير</li>
                <li>مكافحة بق الفراش</li>
                <li>مكافحة الفئران</li>
                <li>مكافحة الأرضة</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">المحافظات</h4>
              <ul className="space-y-2 text-gray-300">
                <li>العاصمة</li>
                <li>حولي</li>
                <li>الفروانية</li>
                <li>الجهراء</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-gray-300">
                <p>📞 +965 552 11154</p>
                <p>📧 info@alnours.com</p>
                <p>📍 جميع محافظات الكويت</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 شركة النورس لمكافحة الحشرات والقوارض. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

<div className='mt-10'><SocialLinks /></div>
