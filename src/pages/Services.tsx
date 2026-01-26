import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Bug, 
  Home, 
  Shield, 
  Clock, 
  CheckCircle, 
  Star, 
  Phone,
  Zap,
  Leaf,
  Award
} from 'lucide-react';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const mainServices = [
    {
      id: 'ants-cockroaches',
      title: 'مكافحة النمل والصراصير',
      icon: '🐜',
      description: 'حلول فعالة للقضاء على النمل والصراصير نهائياً',
      details: 'نستخدم تقنيات متقدمة للقضاء على النمل والصراصير من المصدر، مع ضمان عدم عودتها.',
      features: ['تحديد مصادر التكاثر', 'علاج شامل للمنطقة', 'مواد آمنة للأطفال', 'ضمان 6 أشهر'],
    },
    {
      id: 'bed-bugs',
      title: 'مكافحة بق الفراش وعث السجاد',
      icon: '🛏️',
      description: 'تطهير شامل للمراتب والأثاث من بق الفراش',
      details: 'معالجة متخصصة للمراتب والأثاث باستخدام تقنيات البخار والمواد المعتمدة.',
      features: ['تنظيف بالبخار الساخن', 'مواد مضادة للحساسية', 'فحص شامل للأثاث', 'ضمان 3 أشهر'],
      
    },
    {
      id: 'rodents',
      title: 'مكافحة الفئران والقوارض',
      icon: '🐭',
      description: 'إبادة آمنة وفعالة للفئران والقوارض',
      details: 'حلول متكاملة لمكافحة القوارض مع إغلاق نقاط الدخول ومنع العودة.',
      features: ['تحديد نقاط الدخول', 'طعوم آمنة ومعتمدة', 'إغلاق الثقوب', 'متابعة دورية'],
     
    },
    {
      id: 'termites',
      title: 'مكافحة الأرضة',
      icon: '🏠',
      description: 'حماية المباني من أضرار الأرضة والنمل الأبيض',
      details: 'حماية شاملة للمباني من الأرضة باستخدام أحدث التقنيات والمواد المتخصصة.',
      features: ['فحص شامل للمبنى', 'حقن التربة', 'حماية الأخشاب', 'ضمان سنة كاملة'],
      
    },
    {
      id: 'crawling-insects',
      title: 'مكافحة الحشرات الزاحفة',
      icon: '🦗',
      description: 'القضاء على جميع أنواع الحشرات الزاحفة',
      details: 'معالجة شاملة لجميع أنواع الحشرات الزاحفة مثل الخنافس والعناكب والحشرات الأخرى.',
      features: ['تحديد نوع الحشرة', 'علاج مستهدف', 'رش وقائي', 'ضمان 4 أشهر'],
      
    },
    {
      id: 'flying-insects',
      title: 'مكافحة الحشرات الطائرة',
      icon: '🦟',
      description: 'حلول متقدمة لمكافحة الذباب والبعوض',
      details: 'تقنيات متطورة للقضاء على الحشرات الطائرة مع حلول وقائية طويلة المدى.',
      features: ['رش ضبابي متخصص', 'مصائد ذكية', 'علاج المصادر', 'حماية موسمية'],
      
    }
  ];

  const additionalServices = [
    {
      title: 'مكافحة القوارض الزراعية والبرية',
      description: 'خدمات متخصصة للمزارع والمناطق الخارجية',
      icon: '🌾'
    },
    {
      title: 'خدمات رش المبيدات الحشرية',
      description: 'رش وقائي دوري للحماية المستمرة',
      icon: '💨'
    },
    {
      title: 'التعقيم والتطهير',
      description: 'خدمات تعقيم شاملة للمنازل والمكاتب',
      icon: '🧽'
    },
    {
      title: 'الاستشارات الوقائية',
      description: 'نصائح وإرشادات لمنع ظهور الآفات',
      icon: '💡'
    }
  ];

  const serviceFeatures = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'مكافحة تامة وشاملة',
      description: 'نغطي كل زاوية في المكان لضمان القضاء التام على الآفات'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'القضاء على أسباب التكاثر',
      description: 'نعالج المشكلة من جذورها لمنع عودة الحشرات مرة أخرى'
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: 'متابعة وضمان شامل',
      description: 'ضمان على جميع خدماتنا مع متابعة دورية مجانية'
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'مواد آمنة ومرخصة',
      description: 'نستخدم مواد معتمدة وآمنة للأطفال والحيوانات الأليفة'
    }
  ];

  const packages = [
    {
      name: 'الباقة الأساسية',
      duration: 'خدمة واحدة',
      features: [
        'فحص شامل للمكان',
        'معالجة نوع واحد من الآفات',
        'ضمان شهرين',
        'استشارة مجانية'
      ],
      popular: false
    },
    {
      name: 'الباقة الشاملة',
      duration: 'خدمة شاملة',
      features: [
        'فحص وتقييم كامل',
        'معالجة جميع أنواع الآفات',
        'ضمان 6 أشهر',
        'زيارة متابعة مجانية',
        'خدمة طوارئ مجانية'
      ],
      popular: true
    },
    {
      name: 'الباقة السنوية',
      duration: 'عقد سنوي',
      features: [
        '4 زيارات في السنة',
        'معالجة شاملة لجميع الآفات',
        'ضمان سنة كاملة',
        'خدمة طوارئ مجانية',
        'تقارير دورية',
        'خصم 25% على الخدمات الإضافية'
      ],
      popular: false
    }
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
                className="h-16 w-auto md:h-20"
              />
          </div>
          <h1 className="text-5xl font-bold mb-4">خدماتنا المتخصصة</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            مكافحة تامة وشاملة لكل مكان - حلول مضمونة لجميع أنواع الآفات
          </p>
        </div>
      </header>

      {/* Main Services */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              خدماتنا الأساسية
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              حلول متخصصة لكل نوع من أنواع الآفات
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4">{service.icon}</div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Badge variant="secondary" className="text-sm">
                        {service.duration}
                      </Badge>
                      <span className="font-bold text-green-600">{service.price}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {service.details}
                    </p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600 ml-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                                        <Button
                      className="w-full btn-primary mt-4"
                      onClick={() => {
                        const message = `
                    مرحباً، أود حجز الخدمة التالية:
                    الخدمة: ${service.title}
                    التفاصيل: ${service.details}
                        `;
                        const encodedMessage = encodeURIComponent(message);
                        window.open(`https://wa.me/96555211154?text=${encodedMessage}`, "_blank");
                      }}
                    >
                      احجز هذه الخدمة
                    </Button>

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              مميزات خدماتنا
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              ما يجعل خدماتنا الأفضل في الكويت
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto text-green-600 mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              خدمات إضافية
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              خدمات متخصصة لاحتياجات خاصة
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {additionalServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <div className="text-4xl">{service.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {service.description}
                      </p>
                    <Button
                                      variant="outline"
                                      className="mt-4"
                                      onClick={() => {
                                        const message = `
                                    مرحباً، أود طلب استشارة للخدمة:
                                    الخدمة: ${service.title}
                                    التفاصيل: ${service.description}
                                        `;
                                        const encodedMessage = encodeURIComponent(message);
                                        window.open(`https://wa.me/96555211154?text=${encodedMessage}`, "_blank");
                                      }}
                                    >
                                      اطلب استشارة
                      </Button>

                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              باقات الخدمة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              اختر الباقة المناسبة لاحتياجاتك
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <Card key={index} className={`relative hover:shadow-lg transition-shadow ${
                pkg.popular ? 'border-green-500 border-2 transform scale-105' : ''
              }`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-green-600 text-white px-4 py-1">
                      الأكثر طلباً
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                  <div className="text-4xl font-bold text-green-600 mb-2">{pkg.price}</div>
                  <CardDescription>{pkg.duration}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-600 ml-2 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                      className={`w-full mt-6 ${pkg.popular ? 'btn-primary' : ''}`}
                      variant={pkg.popular ? 'default' : 'outline'}
                      onClick={() => {
                        const message = `
                    مرحباً، أود حجز الباقة التالية من شركة النورس:
                    الباقة: ${pkg.name}
                    المدة: ${pkg.duration}
                    المميزات: ${pkg.features.join(', ')}
                        `;
                        const encodedMessage = encodeURIComponent(message);
                        window.open(`https://wa.me/96555211154?text=${encodedMessage}`, "_blank");
                      }}
                    >
                      اختر هذه الباقة
                        </Button>

                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              كيف نعمل؟
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              خطوات بسيطة للحصول على خدمة متميزة
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'الاتصال والحجز', description: 'اتصل بنا أو احجز عبر الموقع' },
              { step: '2', title: 'الفحص والتقييم', description: 'فحص شامل وتحديد نوع المشكلة' },
              { step: '3', title: 'تنفيذ الخدمة', description: 'تطبيق الحل المناسب بأمان' },
              { step: '4', title: 'المتابعة والضمان', description: 'متابعة النتائج وتقديم الضمان' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            جاهز للحصول على بيئة خالية من الآفات؟
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            احجز خدمتك الآن واحصل على استشارة مجانية من خبرائنا
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
  size="lg"
  className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-4"
  onClick={() => {
    const message = `مرحباً، أود حجز خدمة من شركة النورس للمكافحة.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/96555211154?text=${encodedMessage}`, "_blank");
  }}
>
  <Phone className="ml-2 h-5 w-5" />
  احجز الآن - واتساب
</Button>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
