import React from 'react';
import { Award, Target, Zap, Users, Clock, Shield, TrendingUp, CheckCircle, Settings, Star, Building, Lightbulb } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';
import SEOHead from '../components/SEOHead';

const AboutPage: React.FC = () => {
  const stats = [
    { number: "25+", label: "Yıllık Tecrübe", description: "Sektörde uzman ekip" },
    { number: "1000+", label: "Tamamlanan Proje", description: "Başarılı insert kampanyası" },
    { number: "100+", label: "Mutlu Müşteri", description: "Düzenli çalıştığımız marka" },
    { number: "24/7", label: "Destek Hizmeti", description: "Kesintisiz müşteri desteği" }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8 text-red-600" />,
      title: "Müşteri Odaklılık",
      description: "Her projeyi müşterinin hedeflerine uygun olarak özel tasarlıyoruz"
    },
    {
      icon: <Clock className="w-8 h-8 text-red-600" />,
      title: "Hız ve Güvenilirlik",
      description: "Zamanında teslimat ve kaliteli hizmet garantisi"
    },
    {
      icon: <Shield className="w-8 h-8 text-red-600" />,
      title: "Kalite Standartları",
      description: "Uluslararası kalite standartlarında üretim ve hizmet"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-red-600" />,
      title: "Sürekli Gelişim",
      description: "Teknoloji ve trendleri takip ederek sürekli kendimizi geliştiriyoruz"
    }
  ];

  const timeline = [
    {
      year: "1998",
      title: "Kuruluş",
      description: "Arge Reklam, reklam danışmanlık ve matbaa alanında faaliyete başladı"
    },
    {
      year: "2012",
      title: "Büyüme",
      description: "Ekip genişletildi ve üretim kapasitesi artırıldı"
    },
    {
      year: "2016",
      title: "Teknoloji Yatırımı",
      description: "Modern baskı teknolojileri ve dijital sistemler entegre edildi"
    },
    {
      year: "2020",
      title: "Dijital Dönüşüm",
      description: "Online sipariş sistemi ve dijital tasarım süreçleri hayata geçirildi"
    },
    {
      year: "2024",
      title: "Liderlik",
      description: "Türkiye'nin önde gelen insert üretim uzmanı konumuna ulaştık"
    }
  ];

  return (
    <div className="pt-20 min-h-screen relative overflow-hidden">
      {/* Unified Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Main Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-red-900 via-gray-900 via-gray-800 via-gray-700 via-gray-800 via-gray-900 via-red-800 to-gray-900"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 opacity-20">
          <Settings className="w-full h-full animate-spin text-red-400" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute top-40 right-40 w-20 h-20 opacity-15">
          <Award className="w-full h-full animate-pulse text-white" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute bottom-32 left-20 w-24 h-24 opacity-10">
          <Star className="w-full h-full animate-spin text-red-300" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute top-1/3 left-1/5 w-16 h-16 opacity-10">
          <Building className="w-full h-full animate-pulse text-red-400" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 opacity-5">
          <Users className="w-full h-full animate-pulse text-white" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute top-1/2 left-1/2 w-14 h-14 opacity-15">
          <TrendingUp className="w-full h-full animate-spin text-red-300" style={{ animationDuration: '20s' }} />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="animate-float-slow absolute top-1/4 left-1/4">
            <Building className="w-16 h-16 text-red-300" />
          </div>
          <div className="animate-float-medium absolute top-1/3 right-1/3">
            <Lightbulb className="w-12 h-12 text-white" />
          </div>
          <div className="animate-float-slow absolute bottom-1/3 left-1/2">
            <Users className="w-20 h-20 text-red-400" />
          </div>
        </div>

        {/* SVG Workflow Lines */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 800">
            <path d="M100,400 Q300,200 500,400 T900,400" stroke="white" strokeWidth="2" fill="none" strokeDasharray="10,5">
              <animate attributeName="stroke-dashoffset" values="0;-30" dur="6s" repeatCount="indefinite" />
            </path>
            <path d="M200,300 Q400,500 600,300 T1000,300" stroke="red" strokeWidth="1" fill="none" strokeDasharray="5,10">
              <animate attributeName="stroke-dashoffset" values="0;-25" dur="8s" repeatCount="indefinite" />
            </path>
            <path d="M50,350 Q250,150 450,350 T850,350" stroke="white" strokeWidth="1" fill="none" strokeDasharray="8,4">
              <animate attributeName="stroke-dashoffset" values="0;-24" dur="6s" repeatCount="indefinite" />
            </path>
            <path d="M150,450 Q350,250 550,450 T950,450" stroke="red" strokeWidth="1" fill="none" strokeDasharray="6,8">
              <animate attributeName="stroke-dashoffset" values="0;-28" dur="8s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>
      </div>

      <SEOHead 
        title="Hakkımızda - Arge Reklam"
        description="1998'den beri reklam danışmanlık ve matbaa alanında faaliyet gösteren Arge Reklam'ın hikayesi, değerleri ve 25+ yıllık tecrübesi."
        keywords="arge reklam hakkında, insert üretimi, reklam ajansı tarihçe, İstanbul matbaa"
        url="/hakkimizda"
      />
      {/* Hero Section */}
      <section className="relative min-h-screen text-white z-10">
        {/* Hero Content */}
        <div className="relative z-10 flex items-center min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Experience Badge */}
            <div className="bg-red-600/90 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full border-2 border-white/30 mb-8 inline-block">
              <div className="flex items-center gap-2 text-white font-bold">
                <Award className="w-5 h-5" />
                <span className="text-xs sm:text-sm">1998'den Beri Sektörde</span>
              </div>
            </div>

            <ScrollAnimation animation="fadeIn">
              <div className="max-w-4xl space-y-8">
                <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
                  25+ Yıllık
                  <span className="text-red-400 block">Tecrübe ile</span>
                  <span className="text-white block">Güvenilir Çözümler</span>
                </h1>
                
                <p className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-3xl">
                  1998 yılından itibaren reklam danışmanlık ve matbaa alanında faaliyet gösteren Arge Reklam, sanayi ve perakende sektörlerinin önde gelen markalarına hizmet vermektedir.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Hikayemizi Keşfet
                  </button>
                  <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300">
                    İletişime Geç
                  </button>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="absolute bottom-8 right-8 flex gap-4 opacity-60">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">ISO 9001</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">25+ Yıl Tecrübe</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Rakamlarla Arge Reklam
              </h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="text-center p-8 bg-gradient-to-br from-gray-700 to-gray-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover-card border border-gray-600">
                  <div className="text-4xl font-bold text-red-600 mb-3">{stat.number}</div>
                  <div className="font-semibold text-white mb-2 text-lg">{stat.label}</div>
                  <div className="text-sm text-gray-300">{stat.description}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimation animation="slideRight" delay={0.2}>
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-red-600/20 rounded-xl">
                      <Building className="w-8 h-8 text-red-600" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                      Hikayemiz
                    </h2>
                  </div>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Arge Reklam, 1998 yılında reklam danışmanlık ve matbaa alanında uzmanlaşmak amacıyla kuruldu.
                    25+ yıllık tecrübemizle, sanayi ve perakende sektörünün dinamik ihtiyaçlarına uygun
                    çözümler geliştirdik.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Bugün, Türkiye'nin önde gelen perakende markalarının güvenilir partneri olarak, 
                    <span className="text-red-600 font-semibold"> hız, kalite ve güvenilirlik</span> ilkelerimizle 
                    müşterilerimizin başarısına katkıda bulunuyoruz.
                  </p>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideLeft" delay={0.4}>
              <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-12 rounded-2xl shadow-2xl border border-gray-600">
                <div className="text-center space-y-8">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Award className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-red-600">25+</div>
                      <div className="text-sm text-gray-300">Yıl Tecrübe</div>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-gray-700">100+</div>
                      <div className="text-sm text-gray-300">Mutlu Müşteri</div>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-green-600">1000+</div>
                      <div className="text-sm text-gray-300">Proje</div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-600">
                    <h3 className="text-xl font-bold text-white mb-4">Başarı Formülümüz</h3>
                    <div className="flex items-center justify-center gap-4 text-sm">
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-semibold">Hız</span>
                      <span className="text-gray-500">+</span>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">Kalite</span>
                      <span className="text-gray-500">+</span>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">Güvenilirlik</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollAnimation animation="slideUp" delay={0.2}>
              <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-10 rounded-2xl border border-gray-600 hover-card shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-red-600/20 rounded-xl mr-4">
                    <Target className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">Misyonumuz</h3>
                </div>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Müşterilerimizin satış hedeflerine ulaşmalarında etkili reklam çözümleri sunarak, 
                  onların başarısına katkıda bulunmak ve sektörde standartları yükseltmek.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideUp" delay={0.4}>
              <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-10 rounded-2xl border border-gray-600 hover-card shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gray-600/50 rounded-xl mr-4">
                    <Zap className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">Vizyonumuz</h3>
                </div>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Insert üretimi ve perakende reklamcılığında Türkiye'nin en güvenilir, 
                  yenilikçi ve teknoloji odaklı ajansı olmak.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Değerlerimiz
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                İş yapış şeklimizi belirleyen temel değerlerimiz
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover-card transform hover:-translate-y-2 border border-gray-600">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 p-3 bg-red-600/20 rounded-xl">
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3">
                        {value.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Tarihçemiz
              </h2>
              <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
              <p className="text-lg text-gray-300">
                25+ yıllık yolculuğumuzun önemli kilometre taşları
              </p>
            </div>
          </ScrollAnimation>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-red-400 to-red-600 rounded-full"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <ScrollAnimation key={index} animation="slideRight" delay={index * 0.1}>
                  <div className="relative flex items-start gap-8">
                    {/* Timeline Dot */}
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-xl hover:scale-110 transition-transform duration-300">
                      {item.year.slice(-2)}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover-card transform hover:-translate-y-1 border border-gray-700">
                      {/* Timeline Icon */}
                      <div className="flex justify-center mb-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          index === 0 ? 'bg-blue-100' :
                          index === 1 ? 'bg-green-100' :
                          index === 2 ? 'bg-purple-100' :
                          index === 3 ? 'bg-orange-100' : 'bg-red-100'
                        }`}>
                          {index === 0 && <Building className="w-6 h-6 text-blue-600" />}
                          {index === 1 && <TrendingUp className="w-6 h-6 text-green-600" />}
                          {index === 2 && <Settings className="w-6 h-6 text-purple-600" />}
                          {index === 3 && <Zap className="w-6 h-6 text-orange-600" />}
                          {index === 4 && <Star className="w-6 h-6 text-red-600" />}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-sm font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full">
                          {item.year}
                        </span>
                        <h3 className="text-2xl font-bold text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-lg">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium">
                <Users className="w-4 h-4 mr-2" />
                Uzman Ekibimiz
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Başarının Arkasındaki Ekip
              </h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                25+ yıllık tecrübeli tasarımcılar, üretim uzmanları ve müşteri temsilcilerinden 
                oluşan profesyonel ekibimizle her projede mükemmelliği hedefliyoruz.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover-card">
                  <CheckCircle className="w-10 h-10 text-white mx-auto mb-6" />
                  <h3 className="font-bold text-white mb-3 text-lg">Tasarım Ekibi</h3>
                  <p className="text-gray-200">Yaratıcı ve deneyimli tasarımcılar</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover-card">
                  <CheckCircle className="w-10 h-10 text-white mx-auto mb-6" />
                  <h3 className="font-bold text-white mb-3 text-lg">Üretim Uzmanları</h3>
                  <p className="text-gray-200">Kalite kontrol ve üretim süreçleri</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover-card">
                  <CheckCircle className="w-10 h-10 text-white mx-auto mb-6" />
                  <h3 className="font-bold text-white mb-3 text-lg">Müşteri Hizmetleri</h3>
                  <p className="text-gray-200">7/24 destek ve proje takibi</p>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Custom CSS for floating animations */}
      <style jsx>{`
        @keyframes float-slow {
          0% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-10px) rotate(90deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
          75% { transform: translateY(-10px) rotate(270deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }
        @keyframes float-medium {
          0% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(120deg); }
          66% { transform: translateY(-8px) rotate(240deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }
        @keyframes float-fast {
          0% { transform: translateY(0px) rotate(0deg); }
          20% { transform: translateY(-25px) rotate(72deg); }
          40% { transform: translateY(-15px) rotate(144deg); }
          60% { transform: translateY(-20px) rotate(216deg); }
          80% { transform: translateY(-10px) rotate(288deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 12s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 12s ease-in-out infinite;
        }
        
        /* Smooth section transitions */
        .transition-all {
          transition: all 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;