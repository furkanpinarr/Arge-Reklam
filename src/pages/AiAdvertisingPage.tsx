import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Brain, Target, TrendingUp, Users, CheckCircle, Zap, BarChart3, Eye } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';

const AiAdvertisingPage: React.FC = () => {
  const benefits = [
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Hassas Hedefleme",
      description: "Aynı reklam herkese değil, sadece ilgilenecek kişilere gösteriliyor"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-600" />,
      title: "Artan Verimlilik",
      description: "Tıklama oranları artıyor, reklam maliyetleri düşüyor"
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "Güçlü Sadakat",
      description: "Marka sadakati ve geri dönüş oranı güçleniyor"
    }
  ];

  const services = [
    {
      icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
      title: "AI Destekli Segmentasyon",
      description: "Web kampanyalarında yapay zeka destekli kullanıcı segmentasyonu"
    },
    {
      icon: <Eye className="w-8 h-8 text-green-600" />,
      title: "Kişisel E-posta Pazarlama",
      description: "Kişiye özel teklifleri otomatik olarak oluşturma"
    },
    {
      icon: <Zap className="w-8 h-8 text-orange-600" />,
      title: "Akıllı A/B Testleri",
      description: "Makine öğrenmesi ile en verimli kombinasyonları belirleme"
    }
  ];

  const stats = [
    { number: "75%", label: "Tıklama Oranı Artışı" },
    { number: "40%", label: "Maliyet Azalması" },
    { number: "60%", label: "Dönüşüm Artışı" },
    { number: "85%", label: "Müşteri Memnuniyeti" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-8">
              <Link
                to="/"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Ana Sayfaya Dön
              </Link>
              
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
                <Brain className="w-4 h-4 mr-2" />
                15 Ocak 2024
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                🧠 Yapay Zeka Destekli Reklamcılık ile Hedef Kitlenizi Birebir Yakalamak Artık Mümkün!
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Dijital reklamcılık hızla evrilirken, klasik hedefleme yöntemleri yerini artık daha zeki, 
                daha verimli modellere bırakıyor. Arge Reklam olarak biz de bu dönüşüme ayak uydurarak 
                kampanyalarımızda yapay zekâ tabanlı kişiselleştirme teknolojilerini devreye aldık.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="scaleIn" delay={0.3}>
            <div className="relative">
              <img 
                src="/Yapay-Zeka.jpg.webp" 
                alt="Yapay Zeka Reklamcılık" 
                className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent rounded-2xl"></div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* What Does This Mean */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="slideUp">
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Brain className="w-10 h-10 text-blue-600" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  🤖 Peki bu ne anlama geliyor?
                </h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Yapay zekâ, kullanıcı davranışlarını analiz ederek her bireye özel içerikler sunabiliyor. Böylece:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {benefits.map((benefit, index) => (
                  <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                    <div className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="flex justify-center mb-6">
                        {benefit.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimation animation="slideRight">
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Zap className="w-8 h-8 text-blue-600" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    🚀 Arge Reklam olarak ne yapıyoruz?
                  </h2>
                </div>

                <div className="space-y-6">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="flex-shrink-0 p-3 bg-gray-50 rounded-xl">
                        {service.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideLeft" delay={0.3}>
              <div className="relative">
                <img 
                  src="/IMG_5424.jpg" 
                  alt="AI Teknolojileri" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 rounded-full opacity-10"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-600 rounded-full opacity-5"></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                📈 Sonuç mu?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Daha az bütçeyle daha fazla etki.<br />
                Bu da hem çevreye hem müşterinin cebine kazanç!
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                AI Destekli Reklamcılığa Geçiş Yapın
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Yapay zeka teknolojileri ile reklamlarınızın etkinliğini artırın. 
                Ücretsiz danışmanlık için hemen iletişime geçin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/iletisim"
                  className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Brain className="w-5 h-5 mr-2" />
                  AI Reklamcılık Danışmanlığı Al
                </Link>
                <Link
                  to="/hizmetler"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
                >
                  Hizmetlerimizi İncele
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default AiAdvertisingPage;