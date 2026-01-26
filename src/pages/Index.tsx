import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Award, Users, Clock, CheckCircle, Star, ArrowRight } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Shield className="h-12 w-12" /> ,
      title: 'الأمان والجودة',
      description: 'نستخدم مواد آمنة ومرخصة من وزارة الصحة الكويتية، مع ضمان عدم الإضرار بالأطفال أو الحيوانات الأليفة.'
    },
    {
      icon: <Award className="h-12 w-12" />,
      title: 'الخبرة والاحترافية',
      description: 'فريق متخصص مدرب على أحدث تقنيات مكافحة الآفات، مع فهم عميق لطبيعة المناخ الكويتي.'
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: 'خدمة العملاء',
      description: 'دعم فني متواصل ومتابعة مستمرة لضمان رضا العملاء والحصول على أفضل النتائج.'
    },
    {
      icon: <Clock className="h-12 w-12" />,
      title: 'الاستجابة السريعة',
      description: 'خدمة طوارئ 24/7 مع إمكانية الوصول في نفس اليوم لجميع محافظات الكويت.'
    }
  ];

  const achievements = [
    { number: '10+', label: 'سنوات من الخبرة' },
    { number: '5000+', label: 'عميل راضٍ' },
    { number: '6', label: 'محافظات نخدمها' },
    { number: '24/7', label: 'خدمة مستمرة' }
  ];

  const certifications = [
    'مرخص من وزارة الصحة الكويتية',
    'معتمد من بلدية الكويت',
    'شهادة ISO 9001 لإدارة الجودة',
    'عضوية جمعية مكافحة الآفات الخليجية'
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <img 
              src="./images/WhatsApp Image 2026-01-12 at 1.51.59 AM.jpeg" 
              alt="شعار شركة النورس"
              className="h-24 w-auto md:h-28 filter brightness-0 invert"
            />
          </div>
          <h1 className="text-5xl font-bold mb-4">من نحن</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            شركة النورس - رائدة في مجال مكافحة الحشرات والقوارض في دولة الكويت
          </p>
        </div>
      </header>

      {/* Company Story */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
                قصة شركة النورس
              </h2>
              <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  تأسست شركة النورس لمكافحة الحشرات والقوارض من رؤية واضحة: توفير حلول آمنة وفعالة 
                  لمكافحة الآفات في البيئة الكويتية الفريدة. منذ انطلاقتنا، كنا نؤمن بأن كل منزل 
                  وكل مكان عمل يستحق أن يكون بيئة صحية وآمنة.
                </p>
                <p>
                  في مواجهة الآفات، لا يكفي العلاج العشوائي، بل الخبرة هي الفارق الحقيقي. 
                  في بيئة الكويت الفريدة، نطبق حلولاً مدروسة تحقق نتائج دائمة، مع فهم عميق 
                  لطبيعة المناخ الصحراوي وتأثيره على أنواع الآفات المختلفة.
                </p>
                <p>
                  نحن نقدم حلول مكافحة شاملة وآمنة، تضمن لك بيئة نظيفة وصحية خالية من 
                  الحشرات والقوارض على المدى الطويل. استرح واترك لنا المهمة، فصحتك وراحتك 
                  هي أولويتنا الأولى.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1558634742-56096b49522b?w=600&auto=format&fit=crop&q=80" 
                alt="مدينة الكويت"
                className="rounded-lg shadow-lg w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-bold">10+</div>
                <div className="text-sm">سنوات خبرة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
              <CardHeader className="text-center">
                <div className="mx-auto bg-green-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <Star className="h-8 w-8" />
                </div>
                <CardTitle className="text-3xl text-green-700 dark:text-green-300">رؤيتنا</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  أن نكون الشركة الرائدة في مجال مكافحة الحشرات في الكويت، نقدم حلولاً آمنة ومضمونة 
                  تضمن بيئة صحية خالية من الآفات، مع الحفاظ على أعلى معايير الجودة والأمان.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
              <CardHeader className="text-center">
                <div className="mx-auto bg-blue-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <CardTitle className="text-3xl text-blue-700 dark:text-blue-300">رسالتنا</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  نحن نقدم حلول مكافحة شاملة وآمنة، تضمن لك بيئة نظيفة وصحية خالية من الحشرات 
                  والقوارض على المدى الطويل، مع استخدام أحدث التقنيات والمواد المرخصة.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              قيمنا ومبادئنا
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              المبادئ التي نؤمن بها ونطبقها في كل خدمة نقدمها
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto text-green-600 mb-4">
                    {value.icon}
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">إنجازاتنا بالأرقام</h2>
            <p className="text-xl opacity-90">
              أرقام تعكس ثقة عملائنا وجودة خدماتنا
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
                <div className="text-5xl font-bold mb-2">{achievement.number}</div>
                <div className="text-lg opacity-90">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
              التراخيص والشهادات
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              معتمدون ومرخصون من أعلى الجهات الرسمية
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <CheckCircle className="h-8 w-8 text-green-600 ml-4 flex-shrink-0" />
                <span className="text-lg text-gray-700 dark:text-gray-300">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kuwait Environment Expertise */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1649083048269-8bfb755e7b87?w=600&auto=format&fit=crop&q=80" 
                alt="بيئة نظيفة وآمنة"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
                خبرة متخصصة في البيئة الكويتية
              </h2>
              <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  نفهم التحديات الفريدة التي تفرضها بيئة الكويت الصحراوية، من درجات الحرارة العالية 
                  إلى الرطوبة المتغيرة، وكيف تؤثر هذه العوامل على أنواع الآفات وسلوكها.
                </p>
                <p>
                  فريقنا المتخصص يطبق استراتيجيات مكافحة مصممة خصيصاً للمناخ الكويتي، مع مراعاة 
                  طبيعة المباني والبيئة السكنية في كل محافظة.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border-r-4 border-green-600">
                  <h3 className="text-xl font-bold text-green-700 dark:text-green-300 mb-2">
                    التزامنا بالاستخدام الآمن
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    نستخدم مواد مرخصة وآمنة للأطفال والحيوانات الأليفة، مع ضمان الفعالية القصوى 
                    في القضاء على الآفات دون الإضرار بالبيئة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            اختر الخبرة، اختر الأمان، اختر النورس
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            انضم إلى آلاف العملاء الذين اختاروا النورس لحماية منازلهم ومكاتبهم
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-4">
              احجز استشارة مجانية
              <ArrowRight className="mr-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-4">
              اتصل بنا الآن
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
