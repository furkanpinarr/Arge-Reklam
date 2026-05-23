import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Palette, Eye, Leaf, CheckCircle, Minimize2, Target, Heart } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';

const MinimalistDesignPage: React.FC = () => {
  const principles = [
    {
      icon: <Eye className="w-8 h-8 text-green-600" />,
      title: "Göz Yormuyor",
      description: "Mesajı doğrudan iletiyor, dikkat dağıtmıyor"
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Ürünü Öne Çıkarıyor",
      description: "Ürün ya da hizmeti ön plana çıkarıyor"
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-700" />,
      title: "Çevre Dostu",
      description: "Daha az mürekkep ve daha az kağıt kullanımıyla çevreci"
    }
  ];

  const approaches = [
    {
      icon: <Minimize2 className="w-8 h-8 text-purple-600" />,
      title: "Tek Mesaj Odaklı",
      description: "Her kampanya için sadece bir mesaj – bir çağrı kurguluyoruz"
    },
    {
      icon: <Palette className="w-8 h-8 text-orange-600" />,
      title: "Bilinçli Boşluk Kullanımı",
      description: "Beyaz alanları bilinçli kullanıyor, dikkat dağıtıcı kalabalıktan kaçıyoruz"
    },
    {
      icon: <Heart className="w-8 h-8 text-pink-600" />,
      title: "Doğal Renk Paleti",
      description: "Renk paletlerimizde doğal ve yumuşak tonları tercih ediyoruz"
    }
  ];

  const stats = [
    { number: "65%", label: "Daha Fazla Dikkat" },
    { number: "40%", label: "Daha Az Kağıt" },
    { number: "55%", label: "Artan Etki" },
    { number: "80%", label: "Müşteri Tercihi" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-8">
              <Link
                to="/"
                className="inline-flex items-center text-green-600 hover:text-green-700 font-medium mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Ana Sayfaya Dön
              </Link>
              
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
                <Palette className="w-4 h-4 mr-2" />
                05 Ocak 2024
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Az Daha Fazladır: Insert Tasarımlarında Yeni Dönem
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Görsel karmaşa yerini sadeleşmeye bırakıyor. Son yıllarda reklam ve tanıtım dünyasında 
                öne çıkan en büyük değişimlerden biri de minimalist tasarımların yükselişi. 
                Insert (el ilanı, broşür, katalog vb.) tasarımlarında sade, net ve boşluk kullanımı 
                güçlü içerikler, daha fazla dikkat çekiyor.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="scaleIn" delay={0.3}>
            <div className="relative">
              <img 
                src="/grafiktasarim-gorsel-1.jpg" 
                alt="Minimalist Tasarım" 
                className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent rounded-2xl"></div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Why Minimalism */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="slideUp">
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Minimize2 className="w-10 h-10 text-green-600" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  🎯 Neden Minimalizm?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {principles.map((principle, index) => (
                  <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                    <div className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="flex justify-center mb-6">
                        {principle.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{principle.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{principle.description}</p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimation animation="slideRight">
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <Palette className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Arge Reklam olarak nasıl uyguluyoruz?
                  </h2>
                </div>

                <div className="space-y-6">
                  {approaches.map((approach, index) => (
                    <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="flex-shrink-0 p-3 bg-gray-50 rounded-xl">
                        {approach.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{approach.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{approach.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideLeft" delay={0.3}>
              <div className="relative">
                <img 
                  src="/IMG_5426.jpg" 
                  alt="Minimalist Insert Tasarımları" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-green-600 rounded-full opacity-10"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600 rounded-full opacity-5"></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                🖨️ Tasarımda estetik kadar işlevsellik de önemli
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
                Müşterilerimize sunduğumuz insert tasarımları, sadece göze değil karar alma sürecine de hitap ediyor. 
                Sadelik bazen en güçlü ses olabilir.
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-green-600 mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Design Examples */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Minimalist Tasarım Örnekleri
              </h2>
              <p className="text-lg text-gray-600">
                Sadelik ve etkinliğin buluştuğu tasarımlarımız
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Süpermarket Insert",
                description: "Tek ürün odaklı, net mesaj",
                image: "/IMG_5425.jpg"
              },
              {
                title: "Teknoloji Broşürü", 
                description: "Minimalist yaklaşım, maksimum etki",
                image: "/IMG_5424.jpg"
              },
              {
                title: "Moda Kataloğu",
                description: "Sade tasarım, güçlü görsel",
                image: "/IMG_5426.jpg"
              }
            ].map((example, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <img 
                    src={example.image} 
                    alt={example.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{example.title}</h3>
                    <p className="text-gray-600">{example.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Minimalist Tasarımlarla Fark Yaratın
              </h2>
              <p className="text-xl text-green-100 max-w-2xl mx-auto">
                Sade ama etkili tasarımlarla mesajınızı güçlendirin. 
                Minimalist insert tasarımları için hemen iletişime geçin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/iletisim"
                  className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Palette className="w-5 h-5 mr-2" />
                  Minimalist Tasarım Talebi
                </Link>
                <Link
                  to="/calismalari"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-all duration-300"
                >
                  Tasarım Örnekleri
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default MinimalistDesignPage;