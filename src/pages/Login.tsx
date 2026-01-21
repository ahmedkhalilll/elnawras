import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Phone, 
  Mail, 
  Shield, 
  CheckCircle,
  ArrowRight,
  User,
  Lock,
  MessageSquare
} from 'lucide-react';

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loginMethod, setLoginMethod] = useState('phone');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async (method: string) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsOtpSent(true);
      setIsLoading(false);
    }, 2000);
  };

  const handleVerifyOTP = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to dashboard or home page
      alert('تم تسجيل الدخول بنجاح!');
    }, 1500);
  };

  const handleGoogleLogin = () => {
    // Implement Google OAuth
    alert('سيتم تفعيل تسجيل الدخول عبر Google قريباً');
  };

  const loginMethods = [
    {
      id: 'google',
      title: 'تسجيل الدخول عبر Google',
      icon: '🔍',
      description: 'سريع وآمن باستخدام حساب Google الخاص بك',
      color: 'bg-red-500 hover:bg-red-600'
    },
    {
      id: 'phone',
      title: 'تسجيل الدخول برقم الهاتف',
      icon: '📱',
      description: 'احصل على كود تحقق عبر الرسائل النصية',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'email',
      title: 'تسجيل الدخول عبر البريد الإلكتروني',
      icon: '📧',
      description: 'احصل على كود تحقق عبر البريد الإلكتروني',
      color: 'bg-blue-500 hover:bg-blue-600'
    }
  ];

  const benefits = [
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: 'تتبع طلباتك',
      description: 'راقب حالة جميع طلبات الخدمة'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'حفظ بياناتك',
      description: 'احفظ عنوانك ومعلومات الاتصال'
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: 'دعم مخصص',
      description: 'احصل على دعم فني مخصص'
    },
    {
      icon: <User className="h-6 w-6" />,
      title: 'عروض حصرية',
      description: 'احصل على خصومات وعروض خاصة'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <img 
                src="./images/WhatsApp Image 2026-01-12 at 1.51.59 AM.jpeg" 
                alt="شعار شركة النورس"
                className="h-14 w-auto md:h-16"
              />
              <div className="text-sm text-gray-600 dark:text-gray-300">مكافحة الحشرات والقوارض</div>
            </div>
            <Button variant="outline" onClick={() => window.history.back()}>
              العودة للموقع
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Benefits */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
                مرحباً بك في النورس
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                سجل دخولك للاستفادة من جميع خدماتنا المتميزة والحصول على تجربة مخصصة
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3 space-x-reverse">
                  <div className="text-green-600 mt-1">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-700">
              <div className="flex items-center text-green-700 dark:text-green-300 mb-2">
                <Shield className="h-5 w-5 ml-2" />
                <span className="font-semibold">أمان وخصوصية</span>
              </div>
              <p className="text-sm text-green-600 dark:text-green-400">
                نحن نحمي بياناتك الشخصية بأعلى معايير الأمان والخصوصية
              </p>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="max-w-md mx-auto w-full">
            <Card className="shadow-xl">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">تسجيل الدخول</CardTitle>
                <CardDescription>
                  اختر الطريقة المفضلة لديك لتسجيل الدخول
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={loginMethod} onValueChange={setLoginMethod} className="space-y-6">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="google" className="text-xs">Google</TabsTrigger>
                    <TabsTrigger value="phone" className="text-xs">الهاتف</TabsTrigger>
                    <TabsTrigger value="email" className="text-xs">الإيميل</TabsTrigger>
                  </TabsList>

                  {/* Google Login */}
                  <TabsContent value="google" className="space-y-4">
                    <div className="text-center space-y-4">
                      <div className="text-6xl mb-4">🔍</div>
                      <h3 className="text-lg font-semibold">تسجيل الدخول عبر Google</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        سريع وآمن باستخدام حساب Google الخاص بك
                      </p>
                      <Button 
                        onClick={handleGoogleLogin}
                        className="w-full bg-red-500 hover:bg-red-600 text-white"
                        size="lg"
                      >
                        <span className="ml-2">🔍</span>
                        متابعة مع Google
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Phone Login */}
                  <TabsContent value="phone" className="space-y-4">
                    {!isOtpSent ? (
                      <div className="space-y-4">
                        <div className="text-center mb-4">
                          <div className="text-4xl mb-2">📱</div>
                          <h3 className="text-lg font-semibold">رقم الهاتف</h3>
                        </div>
                        <div>
                          <Label htmlFor="phone">رقم الهاتف</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+965 1234 5678"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="text-center"
                          />
                        </div>
                        <Button 
                          onClick={() => handleSendOTP('phone')}
                          disabled={!phoneNumber || isLoading}
                          className="w-full"
                          size="lg"
                        >
                          {isLoading ? 'جاري الإرسال...' : 'إرسال كود التحقق'}
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="text-center mb-4">
                          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                          <h3 className="text-lg font-semibold">تم إرسال الكود</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            أدخل الكود المرسل إلى {phoneNumber}
                          </p>
                        </div>
                        <div>
                          <Label htmlFor="otp">كود التحقق</Label>
                          <Input
                            id="otp"
                            type="text"
                            placeholder="123456"
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value)}
                            className="text-center text-2xl tracking-widest"
                            maxLength={6}
                          />
                        </div>
                        <Button 
                          onClick={handleVerifyOTP}
                          disabled={otpCode.length !== 6 || isLoading}
                          className="w-full"
                          size="lg"
                        >
                          {isLoading ? 'جاري التحقق...' : 'تأكيد الكود'}
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setIsOtpSent(false)}
                          className="w-full"
                        >
                          تغيير رقم الهاتف
                        </Button>
                      </div>
                    )}
                  </TabsContent>

                  {/* Email Login */}
                  <TabsContent value="email" className="space-y-4">
                    {!isOtpSent ? (
                      <div className="space-y-4">
                        <div className="text-center mb-4">
                          <div className="text-4xl mb-2">📧</div>
                          <h3 className="text-lg font-semibold">البريد الإلكتروني</h3>
                        </div>
                        <div>
                          <Label htmlFor="email">البريد الإلكتروني</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="example@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                        <Button 
                          onClick={() => handleSendOTP('email')}
                          disabled={!email || isLoading}
                          className="w-full"
                          size="lg"
                        >
                          {isLoading ? 'جاري الإرسال...' : 'إرسال كود التحقق'}
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="text-center mb-4">
                          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                          <h3 className="text-lg font-semibold">تم إرسال الكود</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            تحقق من بريدك الإلكتروني {email}
                          </p>
                        </div>
                        <div>
                          <Label htmlFor="emailOtp">كود التحقق</Label>
                          <Input
                            id="emailOtp"
                            type="text"
                            placeholder="123456"
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value)}
                            className="text-center text-2xl tracking-widest"
                            maxLength={6}
                          />
                        </div>
                        <Button 
                          onClick={handleVerifyOTP}
                          disabled={otpCode.length !== 6 || isLoading}
                          className="w-full"
                          size="lg"
                        >
                          {isLoading ? 'جاري التحقق...' : 'تأكيد الكود'}
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setIsOtpSent(false)}
                          className="w-full"
                        >
                          تغيير البريد الإلكتروني
                        </Button>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    بالمتابعة، أنت توافق على 
                    <a href="#" className="text-green-600 hover:underline">شروط الخدمة</a>
                    {' و '}
                    <a href="#" className="text-green-600 hover:underline">سياسة الخصوصية</a>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Help Section */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                تحتاج مساعدة؟
              </p>
              <div className="flex justify-center space-x-4 space-x-reverse">
                <Button variant="outline" size="sm">
                  <Phone className="h-4 w-4 ml-1" />
                  اتصل بنا
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-4 w-4 ml-1" />
                  واتساب
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;