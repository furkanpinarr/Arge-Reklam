import React, { useState } from 'react';
import { Target, Award, Zap, Users, Clock, CheckCircle, ArrowRight, Phone, Mail, Star, TrendingUp, BarChart3, Settings, Share2, Brain, Cpu, Shield, Package, Leaf, Scissors, Printer, PenTool } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';
import SEOHead from '../components/SEOHead';

const ServicesPage: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      id: 'insert',
      icon: <Target className="w-8 h-8" />,
      title: "Insert Tasarım & Baskı",
      description: "Müşterilerinize etkili ve dönüşüm odaklı materyallerle ulaşmak için profesyonel insert tasarımı ve yüksek kaliteli baskı hizmetleri.",
      features: [
        "Yaratıcı tasarım çözümleri",
        "Yüksek kaliteli baskı",
        "Hızlı teslimat",
        "Rekabetçi fiyat garantisi"
      ],
      color: "from-red-500 to-red-600"
    },
    {
      id: 'social-media',
      icon: <Share2 className="w-8 h-8" />,
      title: "Sosyal Medya Danışmanlığı",
      description: "Markaların dijital varlıklarını ve etkileşimlerini büyütmelerine yardımcı olmak için stratejik sosyal medya yönetimi, içerik planlama ve performans optimizasyonu sunuyoruz.",
      features: [
        "Stratejik içerik planlama",
        "Platform yönetimi ve zamanlama",
        "Kitle büyütme ve etkileşim",
        "Performans analizi ve raporlama"
      ],
      color: "from-sky-500 to-sky-600"
    },
    {
      id: 'ai-advertising',
      icon: <Brain className="w-8 h-8" />,
      title: "Yapay Zeka Destekli Reklam Çözümleri",
      description: "Dijital platformlarda yüksek performanslı reklam görselleri oluşturmak, kampanyaları optimize etmek, müşteri davranışlarını analiz etmek ve yatırım getirisini maksimize etmek için yapay zekadan yararlanıyoruz.",
      features: [
        "Yapay zeka ile reklam görseli ve video üretimi",
        "Akıllı kitle hedefleme",
        "Performans analizi ve optimizasyon",
        "A/B testi otomasyonu"
      ],
      color: "from-red-600 to-red-800"
    },
  ];

  const stats = [
    { number: "1000+", label: "Tamamlanan Proje", icon: <BarChart3 className="w-6 h-6" /> },
    { number: "100+", label: "Mutlu Müşteri", icon: <Users className="w-6 h-6" /> },
    { number: "25+", label: "Yıllık Tecrübe", icon: <Award className="w-6 h-6" /> },
    { number: "24/7", label: "Destek Hizmeti", icon: <Clock className="w-6 h-6" /> }
  ];

  const process = [
    {
      step: "1",
      title: "Analiz & Planlama",
      description: "Projenizi detaylı analiz ederek en uygun stratejiyi belirliyoruz."
    },
    {
      step: "2",
      title: "Tasarım & Geliştirme",
      description: "Yaratıcı ekibimiz projenizi hayata geçiriyor."
    },
    {
      step: "3",
      title: "Üretim & Kalite Kontrol",
      description: "Modern makinelerimizle yüksek kalitede üretim yapıyoruz."
    },
    {
      step: "4",
      title: "Teslimat & Takip",
      description: "Zamanında teslimat ve sonuç takibi ile hizmetimizi tamamlıyoruz."
    }
  ];

  const benefits = [
    {
      icon: <Star className="w-8 h-8 text-yellow-500" />,
      title: "25+ Yıllık Tecrübe",
      description: "Sektörde uzun yıllardır edindiğimiz deneyim"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-500" />,
      title: "Kanıtlanmış Başarı",
      description: "1000+ başarılı proje ve memnun müşteri"
    },
    {
      icon: <Settings className="w-8 h-8 text-blue-500" />,
      title: "Modern Teknoloji",
      description: "Son teknoloji makineler ve yazılımlar"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-red-500" />,
      title: "Kalite Garantisi",
      description: "Her projede %100 kalite garantisi"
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
          <Settings className="w-full h-full animate-spin text-white" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
        </div>
        <div className="absolute bottom-32 left-20 w-24 h-24 opacity-10">
          <Award className="w-full h-full animate-pulse text-red-300" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute top-1/3 left-1/5 w-16 h-16 opacity-10">
          <Star className="w-full h-full animate-spin text-red-400" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 opacity-5">
          <Shield className="w-full h-full animate-pulse text-white" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute top-1/2 left-1/2 w-14 h-14 opacity-15">
          <CheckCircle className="w-full h-full animate-spin text-red-300" style={{ animationDuration: '20s' }} />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="animate-float-slow absolute top-1/4 left-1/4">
            <Settings className="w-16 h-16 text-red-300" />
          </div>
          <div className="animate-float-medium absolute top-1/3 right-1/3">
            <Award className="w-12 h-12 text-white" />
          </div>
          <div className="animate-float-slow absolute bottom-1/3 left-1/2">
            <Star className="w-20 h-20 text-red-400" />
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
        title="Hizmetlerimiz - Insert Tasarım, Yapay Zeka Reklamcılık, Sosyal Medya | Arge Reklam"
        description="Insert tasarım & baskı, yapay zeka destekli reklam çözümleri, sosyal medya danışmanlığı ve elektronik ürün etiketleme. Profesyonel dijital pazarlama çözümleri."
        keywords="insert tasarım, yapay zeka reklam ajansı, sosyal medya danışmanlığı, elektronik ürün etiketleri, dijital pazarlama çözümleri, baskı hizmetleri"
        url="/hizmetler"
      />
      {/* Hero Section */}
      <section className="relative min-h-screen text-white z-10">
        {/* Hero Content */}
        <div className="relative z-10 flex items-center min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quality Service Badge */}
            <div className="bg-red-600/90 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full border-2 border-white/30 mb-8 inline-block">
              <div className="flex items-center gap-2 text-white font-bold">
                <CheckCircle className="w-5 h-5" />
                <span className="text-xs sm:text-sm">25+ Yıl Tecrübe</span>
              </div>
            </div>

            <ScrollAnimation animation="fadeIn">
              <div className="max-w-4xl space-y-8">
                <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
                  Profesyonel
                  <span className="text-red-400 block">Reklam Hizmetleri</span>
                  <span className="text-white block">ile Fark Yaratın</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-3xl">
                  Insert tasarımından yapay zeka destekli reklamcılığa, sosyal medya danışmanlığından ambalaj çözümlerine kadar geniş hizmet yelpazemizle markanızı büyütüyoruz.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Hizmetlerimizi İncele
                  </button>
                  <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300">
                    Teklif Al
                  </button>
                </div>
              </div>
            </ScrollAnimation>
        </div>
        </div>

        {/* ISO & Quality Badges */}
        <div className="absolute bottom-8 right-8 flex gap-4 opacity-60">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">ISO 9001</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">Kalite Garantisi</span>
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
                <div className="text-center p-6 bg-gradient-to-br from-gray-700 to-gray-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-600">
                  <div className="flex justify-center mb-3 text-red-600">
                    {stat.icon}
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-300 font-medium">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Detaylı Hizmetlerimiz
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Her hizmetimiz, müşterilerimizin ihtiyaçlarına özel olarak tasarlanmıştır
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ScrollAnimation key={service.id} animation="slideUp" delay={index * 0.1}>
                <div className="group bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700 overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
                  
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`p-3 bg-gradient-to-r ${service.color} rounded-xl text-white`}>
                        {service.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                    </div>
                    
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="space-y-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <button className={`w-full bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}>
                      Teklif Al
                    </button>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Çalışma Sürecimiz
              </h2>
              <p className="text-lg text-gray-300">
                4 adımda profesyonel hizmet süreci
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="text-center group">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto group-hover:scale-110 transition-transform duration-300">
                      {step.step}
                    </div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-300"></div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimation animation="slideRight">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Neden Arge Reklam?
                  </h2>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    25+ yıllık tecrübemiz, modern teknolojimiz ve müşteri odaklı yaklaşımımızla 
                    projelerinizde fark yaratıyoruz.
                  </p>
                </div>

                <div className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors duration-300 border border-gray-700">
                      <div className="flex-shrink-0">
                        {benefit.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-2">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-300">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideLeft" delay={0.3}>
              <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-2xl border border-gray-600">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Kalite Garantisi
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Her projemizde %100 kalite garantisi veriyoruz. 
                    Memnun kalmazsanız, ücretsiz revizyon hakkınız var.
                  </p>
                  <div className="flex justify-center gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">100%</div>
                      <div className="text-sm text-gray-400">Kalite</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">24/7</div>
                      <div className="text-sm text-gray-400">Destek</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">25+</div>
                      <div className="text-sm text-gray-400">Yıl</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Ambalaj Section */}
      <section id="ambalaj" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 px-5 py-2 rounded-full mb-6">
                <Leaf className="w-4 h-4 text-red-400" />
                <span className="text-red-300 font-semibold text-sm">%100 Geri Dönüşümlü Malzeme</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ambalaj Hizmetleri
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Gıda, kozmetik ve endüstriyel sektörler için çevreci ve dayanıklı ambalaj çözümleri sunuyoruz.
              </p>
              <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
            </div>
          </ScrollAnimation>

          {/* Ambalaj Process Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <PenTool className="w-10 h-10" />,
                title: "Tasarım ve Prototipleme",
                description: "Ürününüze özel tasarımlar ve örnek üretim süreçleri.",
                color: "from-red-500 to-red-600"
              },
              {
                icon: <Printer className="w-10 h-10" />,
                title: "Üretim ve Baskı",
                description: "Ofset ve dijital baskı teknikleriyle yüksek kaliteli üretim.",
                color: "from-gray-600 to-gray-800"
              },
              {
                icon: <Scissors className="w-10 h-10" />,
                title: "Kesim ve Katlama",
                description: "Son teknolojiyle tam ölçülü kesim ve hızlı katlama işlemleri.",
                color: "from-gray-700 to-gray-900"
              }
            ].map((step, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="group relative bg-gray-800 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-700">
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">{step.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 text-center">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed text-center">{step.description}</p>
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>

          {/* Ambalaj Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: <Leaf className="w-12 h-12" />,
                title: "Çevre Dostu Malzemeler",
                description: "FSC sertifikalı, geri dönüştürülebilir çözümler",
                color: "from-red-600 to-red-700"
              },
              {
                icon: <Settings className="w-12 h-12" />,
                title: "Esnek Üretim",
                description: "Küçük veya büyük ölçekli taleplere uygun üretim altyapısı",
                color: "from-gray-600 to-gray-800"
              },
              {
                icon: <CheckCircle className="w-12 h-12" />,
                title: "Kalite ve Detay",
                description: "Her ambalaj aşamasında detaylı kontrol",
                color: "from-gray-700 to-gray-900"
              }
            ].map((feature, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-gray-900 border border-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg`}>
                    <div className="text-white">{feature.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 text-center">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed text-center">{feature.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>

          {/* Ambalaj Image */}
          <ScrollAnimation animation="scaleIn" delay={0.2}>
            <div className="max-w-3xl mx-auto">
              <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
                <div className="relative h-72 md:h-96">
                  <img
                    src="/Ekran Resmi 2025-07-23 13.54.24.png"
                    alt="Ambalaj Örneklerimiz"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">Ambalaj Çözümlerimiz</h3>
                    <p className="text-gray-200">Çevre dostu ve dayanıklı ambalaj tasarımlarımız</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeIn" delay={0.3}>
            <div className="text-center mt-10">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="inline-flex items-center px-8 py-4 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Phone className="w-5 h-5 mr-2" />
                  Hemen Ara
                </button>
                <button className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300">
                  <Mail className="w-5 h-5 mr-2" />
                  Online Teklif Al
                </button>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Projenizi Hayata Geçirelim
              </h2>
              <p className="text-xl text-gray-200 max-w-2xl mx-auto">
                Size en uygun hizmeti sunmaya hazırız. 
                Ücretsiz danışmanlık için hemen iletişime geçin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="inline-flex items-center px-8 py-4 bg-white text-red-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Phone className="w-5 h-5 mr-2" />
                  Hemen Ara
                </button>
                <button className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300">
                  <Mail className="w-5 h-5 mr-2" />
                  E-posta Gönder
                </button>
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
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 12s ease-in-out infinite;
        }
        
        /* Smooth section transitions */
        .transition-all {
          transition: all 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default ServicesPage;