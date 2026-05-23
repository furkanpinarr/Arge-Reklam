import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Clock, Zap, Shield, Target, ChevronLeft, ChevronRight, Play, CheckCircle, Phone, Mail, Building, Truck, Globe, Headphones as HeadphonesIcon, Settings, TrendingUp, Lightbulb, Share2, Brain, Cpu } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';
import SEOHead from '../components/SEOHead';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: "/ChatGPT Image 23 Tem 2025 12_24_15.png",
      title: "Profesyonel Katalog Tasarımı",
      subtitle: "Yaratıcı Çözümler",
      description: "Satış artırıcı katalog tasarımı ve üretimi ile müşterilerinizi etkileyici şekilde bilgilendirin.",
      buttonText: "İncele",
      buttonLink: "/calismalari"
    },
    {
      image: "/ChatGPT Image 23 Tem 2025 12_14_06.png",
      title: "Hızlı ve Güvenilir Hizmet",
      subtitle: "Express Teslimat",
      description: "Acil projeleriniz için hızlı üretim ve teslimat hizmeti sunuyoruz.",
      buttonText: "İletişim",
      buttonLink: "/iletisim"
    }
  ];

  const services = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Insert Tasarım & Baskı",
      description: "Müşterilerinize etkili şekilde ulaşmak için profesyonel insert tasarımı ve yüksek kaliteli baskı hizmetleri.",
      link: "/hizmetler#insert"
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: "Sosyal Medya Danışmanlığı",
      description: "Dijital varlığınızı ve etkileşiminizi büyütmek için stratejik sosyal medya yönetimi ve içerik planlama.",
      link: "/hizmetler#social-media"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Yapay Zeka Destekli Reklamcılık",
      description: "Dijital platformlarda yüksek performanslı reklam görselleri oluşturmak ve yatırım getirisini maksimize etmek için yapay zekadan yararlanın.",
      link: "/hizmetler#ai-advertising"
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Elektronik Ürün Etiketleri",
      description: "Elektronik ürünler için özel tasarım seçenekleriyle dayanıklı, endüstriyel kalitede etiketleme çözümleri.",
      link: "/elektronik-etiketler"
    }
  ];

  const features = [
    {
      icon: <Building className="w-12 h-12 text-red-600" />,
      title: "Kurumsal Çözümler",
      description: "Büyük ölçekli projeler için özel çözümler ve toplu üretim imkanları"
    },
    {
      icon: <Truck className="w-12 h-12 text-blue-600" />,
      title: "Hızlı Teslimat",
      description: "Türkiye geneli hızlı teslimat ağı ile projelerinizi zamanında teslim ediyoruz"
    },
    {
      icon: <Globe className="w-12 h-12 text-green-600" />,
      title: "Geniş Hizmet Ağı",
      description: "Türkiye'nin her yerinden projelerinizi kabul ediyor ve hizmet veriyoruz"
    },
    {
      icon: <HeadphonesIcon className="w-12 h-12 text-purple-600" />,
      title: "7/24 Destek",
      description: "Kesintisiz müşteri desteği ile her zaman yanınızdayız"
    }
  ];

  const clients = [
    { name: "Özsanal", logo: "/ozsanal logo.png" },
    { name: "Bimar", logo: "/bimar logo.jpeg" },
    { name: "Zuliden", logo: "/zuliden logo.png" },
    { name: "Alternatif", logo: "/alternatif logo.png" },
    { name: "Bievve", logo: "/bievve-logo.png" },
    { name: "Mevsim Marketler", logo: "/mevsim-marketler-zinciri-logo.png" }
  ];

  const news = [
    {
      date: "15 Ocak 2024",
      title: "Yapay Zeka Destekli Reklamcılık ile Hedef Kitlenizi Birebir Yakalamak Artık Mümkün!",
      description: "Dijital reklamcılık hızla evrilirken, klasik hedefleme yöntemleri yerini artık daha zeki, daha verimli modellere bırakıyor",
      image: "/Yapay-Zeka.jpg.webp",
      link: "/yapay-zeka-reklamcilik"
    },
    {
      date: "10 Ocak 2024", 
      title: "Sürdürülebilirlik Projesi",
      description: "Çevre dostu üretim süreçlerimizle doğaya saygılı yaklaşım",
      image: "/geri-donusum-sembolunun-bulundugu-urunler.jpg",
      link: "/surdurulebilirlik"
    },
    {
      date: "05 Ocak 2024",
      title: "Az Daha Fazladır: Insert Tasarımlarında Yeni Dönem",
      description: "Görsel karmaşa yerini sadeleşmeye bırakıyor. Son yıllarda reklam ve tanıtım dünyasında öne çıkan en büyük değişimlerden biri de minimalist tasarımların yükselişi",
      image: "/grafiktasarim-gorsel-1.jpg",
      link: "/minimalist-tasarim"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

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
        title="Arge Reklam - Yapay Zeka Destekli Reklam Ajansı ve Dijital Pazarlama Çözümleri"
        description="Insert tasarımı, yapay zeka destekli reklamcılık, sosyal medya danışmanlığı ve elektronik ürün etiketlemede 25+ yıllık uzmanlık. Güvenilir dijital pazarlama çözümleri ortağınız."
        keywords="yapay zeka reklam ajansı, dijital pazarlama çözümleri, insert tasarım, sosyal medya danışmanlığı, elektronik ürün etiketleri, baskı hizmetleri"
        url="/"
      />
      {/* Hero Slider */}
      <section className="relative h-screen overflow-hidden z-10">
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="absolute inset-0 bg-black/50 z-10"></div>
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <ScrollAnimation animation="slideUp" delay={0.2}>
                <div className="space-y-6">
                  <div className="text-red-400 font-semibold text-lg">
                    {heroSlides[currentSlide].subtitle}
                  </div>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                    {heroSlides[currentSlide].title}
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                    {heroSlides[currentSlide].description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Link
                      to={heroSlides[currentSlide].buttonLink}
                      className="inline-flex items-center px-8 py-4 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      {heroSlides[currentSlide].buttonText}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Hizmetlerimiz
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Reklam ihtiyaçlarınız için kapsamlı çözümler sunuyoruz
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <Link
                  to={service.link}
                  className="group block p-8 bg-gray-800 rounded-xl border border-gray-700 hover:border-red-200 hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-red-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-4 flex items-center text-red-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    Detaylar
                  <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Neden Arge Reklam?
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Müşterilerimize sunduğumuz değer ve avantajlar
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="text-center p-8 bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover-card border border-gray-700">
                  <div className="flex justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <ScrollAnimation animation="fadeIn">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-red-600 font-semibold text-lg">
                  Hakkımızda
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Güvenilir Çözüm Ortağınız
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Arge Reklam, perakende sektörünün önde gelen markalarına hizmet vermektedir.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Hız, kalite ve güvenilirlik ilkelerimizle müşterilerimizin başarısına katkıda bulunuyoruz.
                </p>
                
                <Link
                  to="/hakkimizda"
                  className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  Daha Fazla Bilgi
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Haberler & Duyurular
              </h2>
              <p className="text-lg text-gray-300">
                Son gelişmeler ve yeniliklerimiz
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <Link to={item.link} className="group block bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-700">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {item.date}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-4 flex items-center text-red-600 font-semibold">
                      Devamını Oku
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Projeniz İçin Hemen Başlayalım
              </h2>
              <p className="text-xl text-red-100 max-w-2xl mx-auto">
                Size en uygun çözümü sunmaya hazırız. 
                Ücretsiz danışmanlık için hemen iletişime geçin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/iletisim"
                  className="inline-flex items-center px-8 py-4 bg-white text-red-600 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Hemen Ara
                </Link>
                <Link
                  to="/iletisim"
                  className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-all duration-300"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  E-posta Gönder
                </Link>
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
        
        /* Smooth section transitions */}
        .transition-all {
          transition: all 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default HomePage;