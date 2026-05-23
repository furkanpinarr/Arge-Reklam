import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle, Settings, Award, Star, Users, TrendingUp, Building, Lightbulb, Zap, Shield, Package } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';
import SEOHead from '../components/SEOHead';

const ElectronicLabelsPage: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Endüstriyel Kalite Malzemeler",
      description: "Zorlu endüstriyel ortamlar için tasarlanmış premium malzemeler; güvenilirlik ve uzun ömür sağlar.",
      color: "from-red-600 to-red-700",
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Özel Tasarım Seçenekleri",
      description: "Marka kimliğinize, yasal gerekliliklerinize ve ürün özelliklerinize tam uyum sağlayan özel etiket tasarımları.",
      color: "from-gray-700 to-gray-900",
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Isıya ve Aşınmaya Dayanıklılık",
      description: "Yüksek sıcaklıklara ve fiziksel aşınmaya uzun süre dayanabilen özel yapıştırıcılar ve yüzey malzemeleri.",
      color: "from-red-500 to-red-700",
    },
    {
      icon: <Package className="w-12 h-12" />,
      title: "Seri Üretim İçin Uygun",
      description: "Yüzlerden milyonlarca adede kadar tutarlı kaliteyi koruyan ölçeklenebilir üretim süreçleri.",
      color: "from-gray-600 to-gray-800",
    },
  ];

  const useCases = [
    { title: "Tüketici Elektroniği", description: "Uyumlu ve dayanıklı markalama etiketleri gerektiren akıllı telefonlar, tabletler, dizüstü bilgisayarlar ve giyilebilir cihazlar." },
    { title: "Endüstriyel Ekipmanlar", description: "Yağ, çözücü ve aşınmaya dayanıklı etiket gerektiren makineler ve aletler." },
    { title: "Medikal Cihazlar", description: "Sağlık ekipmanları için sıkı düzenleyici standartları karşılayan hassas baskılı etiketler." },
    { title: "PCB ve Bileşen İşaretleme", description: "Barkod veya QR kodu destekli devre kartları ve elektronik bileşenler için ultra küçük etiketler." },
  ];

  return (
    <div className="pt-20 min-h-screen relative overflow-hidden">
      {/* Birleşik Animasyonlu Arka Plan */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900 via-gray-900 via-gray-800 via-gray-700 via-gray-800 via-gray-900 via-red-800 to-gray-900"></div>

        <div className="absolute top-20 right-20 w-32 h-32 opacity-20">
          <Settings className="w-full h-full animate-spin text-red-400" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute top-40 right-40 w-20 h-20 opacity-15">
          <Settings className="w-full h-full animate-spin text-white" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
        </div>
        <div className="absolute bottom-32 left-20 w-24 h-24 opacity-10">
          <Award className="w-full h-full animate-pulse text-red-300" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute top-1/3 left-1/5 w-16 h-16 opacity-10">
          <Star className="w-full h-full animate-spin text-red-400" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 opacity-5">
          <Users className="w-full h-full animate-pulse text-white" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute top-1/2 left-1/2 w-14 h-14 opacity-15">
          <TrendingUp className="w-full h-full animate-spin text-red-300" style={{ animationDuration: '20s' }} />
        </div>

        <div className="absolute inset-0 opacity-10">
          <div className="animate-float-slow absolute top-1/4 left-1/4">
            <Building className="w-16 h-16 text-red-300" />
          </div>
          <div className="animate-float-medium absolute top-1/3 right-1/3">
            <Lightbulb className="w-12 h-12 text-white" />
          </div>
          <div className="animate-float-slow absolute bottom-1/3 left-1/2">
            <Cpu className="w-20 h-20 text-red-400" />
          </div>
        </div>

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
        title="Elektronik Ürün Etiketleri - Ürün Etiketleme Çözümleri | Arge Reklam"
        description="Elektronik ürünler için dayanıklı ve yüksek kaliteli etiketleme çözümleri. Endüstriyel kalite malzemeler, özel tasarım seçenekleri, ısıya ve aşınmaya dayanıklılık. Seri üretim için ürün etiketleme çözümleri."
        keywords="elektronik ürün etiketleri, ürün etiketleme çözümleri, endüstriyel etiketler, özel elektronik etiketler, ısıya dayanıklı etiketler, PCB etiketleri"
        url="/elektronik-etiketler"
      />

      {/* Hero Bölümü */}
      <section className="relative min-h-screen text-white z-10">
        <div className="relative z-10 flex items-center min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-red-600/90 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-white/30 mb-8 inline-block">
              <div className="flex items-center gap-2 text-white font-bold">
                <Cpu className="w-5 h-5" />
                <span>Elektronik Ürün Etiketleri</span>
              </div>
            </div>

            <ScrollAnimation animation="fadeIn">
              <div className="max-w-4xl space-y-8">
                <h1
                  className="text-5xl md:text-7xl font-black leading-tight tracking-tight"
                  style={{ transform: `translateY(${scrollY * 0.1}px)` }}
                >
                  Elektronik Ürünler için
                  <span className="text-red-400 block">Hassas Etiket</span>
                  <span className="text-white block">Çözümleri</span>
                </h1>

                <p
                  className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-3xl"
                  style={{ transform: `translateY(${scrollY * 0.05}px)` }}
                >
                  Markalama, uyumluluk ve uzun vadeli kullanılabilirlik için tasarlanmış, elektronik ürünlere yönelik dayanıklı ve yüksek kaliteli etiketleme çözümleri.
                </p>

                <div
                  className="flex flex-col sm:flex-row gap-4 pt-8"
                  style={{ transform: `translateY(${scrollY * 0.03}px)` }}
                >
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Etiket Çözümlerini Keşfet
                  </button>
                  <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300">
                    Teklif Al
                  </button>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 flex gap-4 opacity-60">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">ISO Sertifikalı</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">RoHS Uyumlu</span>
          </div>
        </div>
      </section>

      {/* Temel Özellikler */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Neden Etiketlerimizi Tercih Etmelisiniz?
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Her etiket, modern elektronik üretim ve ürün etiketleme standartlarının gereksinimlerini karşılayacak şekilde hassasiyetle üretilmektedir.
              </p>
              <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-700">
                  <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg`}>
                    <div className="text-white">{feature.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 text-center">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed text-center">{feature.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Kullanım Alanları */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Uygulama Alanları ve Kullanım Senaryoları
              </h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((item, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-500/40 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-300 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bölümü */}
      <section className="py-20 text-white relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold">
                Ürünlerinizi Etiketlemeye Hazır mısınız?
              </h2>
              <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
                Üretim ihtiyaçlarınıza özel elektronik ürün etiketleme çözümleri için bugün ücretsiz danışmanlık ve teklif alın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Numune Talep Et
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300">
                  Ücretsiz Teklif Al
                </button>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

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
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 12s ease-in-out infinite;
        }
        .transition-all {
          transition: all 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default ElectronicLabelsPage;
