import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf, Recycle, Globe, Users, CheckCircle, TreePine, Droplets, Zap } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';

const SustainabilityPage: React.FC = () => {
  const initiatives = [
    {
      icon: <Recycle className="w-8 h-8 text-green-600" />,
      title: "Geri Dönüştürülebilir Kağıt",
      description: "%100 sertifikalı geri dönüştürülebilir kağıt kullanımı"
    },
    {
      icon: <Droplets className="w-8 h-8 text-blue-600" />,
      title: "Su Bazlı Mürekkepler",
      description: "Çevre dostu su bazlı mürekkepler ile baskı"
    },
    {
      icon: <TreePine className="w-8 h-8 text-green-700" />,
      title: "Minimalist Tasarım",
      description: "Daha az kağıt tüketimi için etkili tasarımlar"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: "Yeşil Enerji",
      description: "Sunucularımızda yenilenebilir enerji kullanımı"
    }
  ];

  const stats = [
    { number: "100%", label: "Geri Dönüştürülebilir Kağıt" },
    { number: "50%", label: "Karbon Ayak İzi Azalması" },
    { number: "75%", label: "Su Bazlı Mürekkep Kullanımı" },
    { number: "90%", label: "Fire Kağıt Geri Dönüşümü" }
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
                <Leaf className="w-4 h-4 mr-2" />
                10 Ocak 2024
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                ♻️ Sürdürülebilirlik Projemizle Geleceğe Yatırım Yapıyoruz!
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Arge Reklam olarak sadece bugünün değil, yarının da iletişimini kurmaya inanıyoruz. 
                Bu yüzden dijital reklamcılık ve insert üretimi süreçlerimizde çevresel etkimizi azaltmak, 
                doğaya daha duyarlı çözümler geliştirmek adına Sürdürülebilirlik Projemizi başlattık.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="scaleIn" delay={0.3}>
            <div className="relative">
              <img 
                src="/geri-donusum-sembolunun-bulundugu-urunler.jpg" 
                alt="Sürdürülebilirlik Projesi" 
                className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent rounded-2xl"></div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Why Sustainability */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="slideUp">
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Globe className="w-10 h-10 text-green-600" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  🌿 Neden Sürdürülebilirlik?
                </h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Reklam sektörü, yüksek kâğıt tüketimi ve enerji kullanımı nedeniyle çevresel ayak izi yüksek bir alan. 
                  Ancak biz bu algıyı değiştirmek istiyoruz. Gerek dijital tarafta karbon salınımını düşürmek, 
                  gerekse basılı insert üretiminde doğaya dost adımlar atmak önceliklerimiz arasında.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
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
          </ScrollAnimation>
        </div>
      </section>

      {/* Insert Production */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimation animation="slideRight">
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <Recycle className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    📦 Insert Üretiminde Doğa Dostu Yaklaşım
                  </h2>
                </div>
                
                <p className="text-lg text-gray-600 leading-relaxed">
                  Insert üretiminde kullandığımız kâğıtların artık %100 geri dönüştürülebilir sertifikalı olmasına 
                  özen gösteriyoruz. Ayrıca:
                </p>

                <div className="space-y-4">
                  {[
                    "Matbaa süreçlerimizde su bazlı mürekkepler kullanıyoruz.",
                    "Gereksiz kâğıt tüketimini azaltmak için daha minimalist ve etkili tasarımlar geliştiriyoruz.",
                    "Tüm fire kâğıtları ayrıştırarak geri dönüşüm sürecine kazandırıyoruz."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideLeft" delay={0.3}>
              <div className="relative">
                <img 
                  src="/IMG_5425.jpg" 
                  alt="Doğa Dostu Üretim" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-green-600 rounded-full opacity-10"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600 rounded-full opacity-5"></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Digital Carbon Footprint */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimation animation="slideRight">
              <div className="relative order-2 lg:order-1">
                <img 
                  src="/IMG_5424.jpg" 
                  alt="Dijital Sürdürülebilirlik" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-600 rounded-full opacity-10"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-green-600 rounded-full opacity-5"></div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideLeft" delay={0.3}>
              <div className="space-y-8 order-1 lg:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Zap className="w-8 h-8 text-blue-600" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    💻 Dijital Tarafta Karbon Ayak İzimizi Azaltıyoruz
                  </h2>
                </div>
                
                <p className="text-lg text-gray-600 leading-relaxed">
                  Web reklamcılığı tarafında ise:
                </p>

                <div className="space-y-4">
                  {[
                    "Sunucularımızı yeşil enerji ile çalışan veri merkezlerine taşıyoruz.",
                    "Kampanya stratejilerimizde daha hedefli ve düşük enerji tüketimli reklam modellerini tercih ediyoruz.",
                    "Ekibimizi sürdürülebilir dijital pazarlama konusunda düzenli olarak bilgilendiriyoruz."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Initiatives Grid */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Sürdürülebilirlik İnisiyatiflerimiz
              </h2>
              <p className="text-lg text-gray-600">
                Çevreye duyarlı üretim için attığımız somut adımlar
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {initiatives.map((initiative, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center hover-card">
                  <div className="flex justify-center mb-6">
                    {initiative.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {initiative.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {initiative.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center space-y-8">
              <div className="flex items-center justify-center gap-4 mb-8">
                <Users className="w-10 h-10 text-green-600" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  👥 İş Ortaklarımızla Birlikte Daha Güçlüyüz
                </h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Sadece kendi süreçlerimizi değil, birlikte çalıştığımız markaları da bu dönüşüme dahil etmek istiyoruz. 
                Tedarikçilerimizle ve müşterilerimizle birlikte sorumlu üretim ve reklamcılık anlayışını 
                yaygınlaştırmayı hedefliyoruz.
              </p>

              <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl border border-green-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Sürdürülebilir Geleceğe Ortak Olun
                </h3>
                <p className="text-gray-600 mb-6">
                  Çevre dostu reklam çözümleri için bizimle iş birliği yapın ve 
                  birlikte daha sürdürülebilir bir gelecek inşa edelim.
                </p>
                <Link
                  to="/iletisim"
                  className="inline-flex items-center px-8 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Leaf className="w-5 h-5 mr-2" />
                  Sürdürülebilir Proje Başlat
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default SustainabilityPage;