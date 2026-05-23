import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Settings, Clock, BarChart3, Palette, Printer, Scissors, Wrench, Timer, CheckCircle, Package, Award, Star, Users, TrendingUp, Building, Lightbulb } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';

const MatbaaPage: React.FC = () => {
  const [currentGalleryImage, setCurrentGalleryImage] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const galleryImages = [
    {
      title: "KBA418 Matbaa Makinesi",
      image: "/KBA418%20MATBAA%20MAK%C4%B0NES%C4%B0.png",
      description: "Profesyonel ofset baskı teknolojisi"
    },
    {
      title: "HP Scitex LX 800 Latex Baskı",
      image: "/HP%20SC%C4%B0TEX%20LX%20800%20320%20CM%20LATEX%20BASKI%20MAK%C4%B0NES%C4%B0.png",
      description: "320 cm genişlik latex baskı teknolojisi"
    },
    {
      title: "Kodak Kalıp Banyo Makinesi",
      image: "/KODAK%20KALIP%2C%20BANYO%20MAK%C4%B0NES%C4%B0.png",
      description: "Hassas kalıp hazırlama ve banyo işlemleri"
    },
    {
      title: "Challenger Lazer Kesim",
      image: "/challenger-lazer-kesim.png",
      description: "6mm-20mm kalınlık hassas kesim"
    },
    {
      title: "Lazer Kesim Makinesi",
      image: "/LAZER%20KES%C4%B0M%206mm%3A%2020mm.png",
      description: "Hassas kesim teknolojisi"
    }
  ];

  const nextGalleryImage = () => {
    setCurrentGalleryImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGalleryImage = () => {
    setCurrentGalleryImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Auto-advance gallery
  useEffect(() => {
    const interval = setInterval(nextGalleryImage, 4000);
    return () => clearInterval(interval);
  }, []);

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

      {/* Hero Section */}
      <section className="relative min-h-screen text-white z-10">
        {/* Hero Content */}
        <div className="relative z-10 flex items-center min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quality Control Badge */}
            <div className="bg-red-600/90 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full border-2 border-white/30 mb-8 inline-block">
              <div className="flex items-center gap-2 text-white font-bold">
                <CheckCircle className="w-5 h-5" />
                <span className="text-xs sm:text-sm">7/24 Kalite Kontrol</span>
              </div>
            </div>

            <ScrollAnimation animation="fadeIn">
              <div className="max-w-4xl space-y-8">
                <h1 
                  className="text-5xl md:text-7xl font-black leading-tight tracking-tight"
                  style={{ transform: `translateY(${scrollY * 0.1}px)` }}
                >
                  Modern Teknoloji ile
                  <span className="text-red-400 block">Profesyonel Baskı</span>
                  <span className="text-white block">Çözümleri</span>
                </h1>
                
                <p 
                  className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-3xl"
                  style={{ transform: `translateY(${scrollY * 0.05}px)` }}
                >
                  Web KBA418 Ofset ve HP Scitex Latex Dijital Baskı makinelerimizle en kaliteli baskı hizmetini sunuyoruz.
                </p>

                <div 
                  className="flex flex-col sm:flex-row gap-4 pt-8"
                  style={{ transform: `translateY(${scrollY * 0.03}px)` }}
                >
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Makine Parkurumuzu İncele
                  </button>
                  <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300">
                    Teklif Al
                  </button>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        {/* ISO & CE Badges */}
        <div className="absolute bottom-8 right-8 flex gap-4 opacity-60">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">ISO 9001</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">CE</span>
          </div>
        </div>
      </section>

      {/* Baskı Süreci - 3 Aşama */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Baskı Süreci
              </h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Palette className="w-12 h-12" />,
                title: "Kalıp Hazırlama",
                description: "Kodak kalıp banyo makinesi ile hassas kalıp hazırlığı ve renk ayrımı.",
                color: "from-purple-500 to-pink-500",
                delay: 0
              },
              {
                icon: <Printer className="w-12 h-12" />,
                title: "Ofset ve Latex Baskı",
                description: "KBA418 ofset ve HP Scitex latex makineleri ile yüksek kaliteli baskı.",
                color: "from-red-500 to-red-600",
                delay: 0.2
              },
              {
                icon: <Scissors className="w-12 h-12" />,
                title: "Lazer Kesim",
                description: "Challenger ve lazer kesim makineleri ile 6mm-20mm hassas kesim işlemleri.",
                color: "from-gray-700 to-gray-900",
                delay: 0.4
              }
            ].map((step, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={step.delay}>
                <div className="group relative">
                  {/* Card */}
                  <div className="bg-gray-800 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-600">
                    {/* Icon Background */}
                    <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      <div className="text-white">
                        {step.icon}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-4 text-center">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-center">
                      {step.description}
                    </p>

                    {/* Step Number */}
                    <div className="absolute -top-4 -right-4 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                  </div>

                  {/* Connection Line */}
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-gray-300 to-transparent transform -translate-y-1/2 z-10">
                      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full"></div>
                    </div>
                  )}
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Neden Bizi Tercih Etmelisiniz */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Neden Bizi Tercih Etmelisiniz?
              </h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wrench className="w-16 h-16" />,
                title: "KBA418 Ofset Teknolojisi",
                description: "Profesyonel ofset baskı makinesi ile yüksek kalite",
                color: "from-red-600 to-red-700",
                bgColor: "bg-gray-900 border-gray-600",
                delay: 0
              },
              {
                icon: <Timer className="w-16 h-16" />,
                title: "HP Scitex Latex Hızı",
                description: "320 cm genişlikte hızlı latex baskı teknolojisi",
                color: "from-gray-700 to-gray-900",
                bgColor: "bg-gray-900 border-gray-600",
                delay: 0.2
              },
              {
                icon: <BarChart3 className="w-16 h-16" />,
                title: "Hassas Lazer Kesim",
                description: "6mm-20mm kalınlık aralığında hassas kesim",
                color: "from-black to-gray-800",
                bgColor: "bg-gray-900 border-gray-600",
                delay: 0.4
              }
            ].map((feature, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={feature.delay}>
                <div className={`${feature.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border`}>
                  {/* Icon */}
                  <div className={`w-24 h-24 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg`}>
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-center text-lg">
                    {feature.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Makine Parkurumuz
              </h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="scaleIn" delay={0.3}>
            <div className="relative max-w-4xl mx-auto">
              {/* Gallery Container */}
              <div className="relative bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
                {/* Image */}
                <div className="relative h-96 md:h-[500px]">
                  <img
                    src={galleryImages[currentGalleryImage].image}
                    alt={galleryImages[currentGalleryImage].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Image Info */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">
                      {galleryImages[currentGalleryImage].title}
                    </h3>
                    <p className="text-gray-200 text-lg">
                      {galleryImages[currentGalleryImage].description}
                    </p>
                  </div>
                </div>

                {/* Navigation */}
                <div className="absolute top-1/2 -translate-y-1/2 left-4">
                  <button 
                    onClick={prevGalleryImage}
                    className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 right-4">
                  <button 
                    onClick={nextGalleryImage}
                    className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Indicators */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex space-x-3">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentGalleryImage(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentGalleryImage 
                          ? 'bg-white scale-125' 
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Gallery Info */}
              <div className="mt-8 text-center">
                <div className="text-gray-400 text-lg">
                  {currentGalleryImage + 1} / {galleryImages.length}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-white relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold">
                Kaliteli Baskı İçin Hemen İletişime Geçin
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                Modern makinelerimiz ve uzman ekibimizle projelerinizi hayata geçiriyoruz. 
                Ücretsiz danışmanlık için hemen arayın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Hemen Ara: +90 533 592 93 13
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300">
                  Online Teklif Al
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

export default MatbaaPage;