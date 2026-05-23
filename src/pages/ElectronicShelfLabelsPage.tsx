import React from 'react';
import { Link } from 'react-router-dom';
import { Wifi, RefreshCw, Monitor, Plug, Battery, QrCode, Building2, ShoppingCart, Pill, Shirt, Hammer, CheckCircle, Phone, Mail, Zap, BarChart3 } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';
import SEOHead from '../components/SEOHead';

const ElectronicShelfLabelsPage: React.FC = () => {
  const features = [
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Anlık Fiyat Güncelleme",
      description: "Fiyat değişikliklerini saniyeler içinde tüm raflara yansıtın. Manuel etiket değiştirme zahmetine son.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Merkezi Yönetim",
      description: "Tüm etiketleri tek bir kontrol panelinden yönetin. Binlerce etiketi aynı anda güncelleyin.",
      color: "from-gray-600 to-gray-800"
    },
    {
      icon: <Plug className="w-8 h-8" />,
      title: "POS / ERP Entegrasyonu",
      description: "Mevcut satış ve stok yönetim sistemlerinizle sorunsuz entegrasyon. Veri tutarsızlığına son.",
      color: "from-red-600 to-red-800"
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Kablosuz Bağlantı",
      description: "Gelişmiş kablosuz teknolojisiyle güçlü ve güvenilir iletişim. Kablo karmaşasından kurtulun.",
      color: "from-gray-500 to-gray-700"
    },
    {
      icon: <Battery className="w-8 h-8" />,
      title: "Uzun Pil Ömrü",
      description: "3-7 yıla kadar uzanan pil ömrüyle bakım maliyetlerinizi minimuma indirin.",
      color: "from-red-500 to-red-700"
    },
    {
      icon: <QrCode className="w-8 h-8" />,
      title: "QR Kod ve Barkod Desteği",
      description: "Müşteriler ürün detaylarına, kampanyalara ve içeriklere QR kod ile anında ulaşabilir.",
      color: "from-gray-700 to-gray-900"
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Çoklu Mağaza Yönetimi",
      description: "Zincirinizin tüm şubelerini tek merkezden yönetin. Kampanyaları aynı anda tüm mağazalara uygulayın.",
      color: "from-red-600 to-red-800"
    }
  ];

  const useCases = [
    {
      icon: <ShoppingCart className="w-10 h-10" />,
      title: "Marketler",
      description: "Gıda ve raf ömrü değişkenliği yüksek ürünlerde anlık fiyat yönetimi.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <Pill className="w-10 h-10" />,
      title: "Eczaneler",
      description: "İlaç ve medikal ürünlerde mevzuata uygun doğru fiyat gösterimi.",
      color: "from-gray-600 to-gray-800"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Teknoloji Mağazaları",
      description: "Hızlı değişen elektronik fiyatlarını anında raflara yansıtın.",
      color: "from-red-600 to-red-800"
    },
    {
      icon: <Shirt className="w-10 h-10" />,
      title: "Giyim Mağazaları",
      description: "Sezon sonu indirimleri ve kampanyaları tüm mağazada eş zamanlı uygulayın.",
      color: "from-gray-500 to-gray-700"
    },
    {
      icon: <Hammer className="w-10 h-10" />,
      title: "Yapı Marketler",
      description: "Büyük ürün yelpazesini kolay yönetin, hammadde fiyat dalgalanmalarına hızlı adapte olun.",
      color: "from-gray-700 to-gray-900"
    }
  ];

  const stats = [
    { number: "%95", label: "Fiyat Hata Azaltımı", icon: <CheckCircle className="w-6 h-6" /> },
    { number: "3-7", label: "Yıl Pil Ömrü", icon: <Battery className="w-6 h-6" /> },
    { number: "<1sn", label: "Güncelleme Süresi", icon: <RefreshCw className="w-6 h-6" /> },
    { number: "7/24", label: "Uzaktan Yönetim", icon: <Monitor className="w-6 h-6" /> }
  ];

  return (
    <div className="pt-20 min-h-screen relative overflow-hidden">
      <SEOHead
        title="Elektronik Raf Etiketleri (ESL) - Dijital Fiyat Etiketi Çözümleri | Arge Reklam"
        description="Market, eczane, teknoloji ve giyim mağazaları için elektronik raf etiketi (ESL) çözümleri. Anlık fiyat güncelleme, merkezi yönetim, POS/ERP entegrasyonu."
        keywords="elektronik raf etiketi, dijital fiyat etiketi, ESL, electronic shelf label, market dijital etiket, fiyat güncelleme sistemi"
        url="/elektronik-raf-etiketleri"
      />

      {/* Unified Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900 via-gray-900 via-gray-800 via-gray-700 via-gray-800 via-gray-900 via-red-800 to-gray-900"></div>

        <div className="absolute top-20 right-20 w-32 h-32 opacity-20">
          <Wifi className="w-full h-full animate-pulse text-red-400" style={{ animationDuration: '3s' }} />
        </div>
        <div className="absolute top-40 right-40 w-20 h-20 opacity-15">
          <RefreshCw className="w-full h-full animate-spin text-white" style={{ animationDuration: '10s' }} />
        </div>
        <div className="absolute bottom-32 left-20 w-24 h-24 opacity-10">
          <BarChart3 className="w-full h-full animate-pulse text-red-300" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute top-1/3 left-1/5 w-16 h-16 opacity-10">
          <Monitor className="w-full h-full animate-pulse text-red-400" style={{ animationDuration: '5s' }} />
        </div>

        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 800">
            <path d="M100,400 Q300,200 500,400 T900,400" stroke="white" strokeWidth="2" fill="none" strokeDasharray="10,5">
              <animate attributeName="stroke-dashoffset" values="0;-30" dur="6s" repeatCount="indefinite" />
            </path>
            <path d="M200,300 Q400,500 600,300 T1000,300" stroke="red" strokeWidth="1" fill="none" strokeDasharray="5,10">
              <animate attributeName="stroke-dashoffset" values="0;-25" dur="8s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen text-white z-10">
        <div className="relative z-10 flex items-center min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-red-600/90 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full border-2 border-white/30 mb-8 inline-block">
              <div className="flex items-center gap-2 text-white font-bold">
                <Wifi className="w-5 h-5" />
                <span className="text-xs sm:text-sm">Electronic Shelf Labels (ESL)</span>
              </div>
            </div>

            <ScrollAnimation animation="fadeIn">
              <div className="max-w-4xl space-y-8">
                <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
                  Elektronik Raf Etiketleri ile
                  <span className="text-red-400 block">Mağazanızı</span>
                  <span className="text-white block">Dijitalleştirin</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-3xl">
                  Anlık fiyat güncelleme, merkezi yönetim ve POS/ERP entegrasyonuyla perakende operasyonlarınızı dönüştürün. Manuel etiket değiştirme maliyetlerine son verin.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <Link
                    to="/iletisim"
                    className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Demo Talep Et
                  </Link>
                  <Link
                    to="/iletisim"
                    className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Teklif Al
                  </Link>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 flex gap-4 opacity-60">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">Hızlı Kurulum</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <span className="text-white font-bold text-sm">7/24 Destek</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="text-center p-6 bg-gradient-to-br from-gray-700 to-gray-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-600">
                  <div className="flex justify-center mb-3 text-red-500">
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

      {/* Features Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Temel Özellikler
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Modern perakende ihtiyaçlarına yönelik kapsamlı dijital etiket çözümleri
              </p>
              <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.08}>
                <div className="group bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700 overflow-hidden">
                  <div className={`h-1.5 bg-gradient-to-r ${feature.color}`}></div>
                  <div className="p-7">
                    <div className={`p-3 bg-gradient-to-r ${feature.color} rounded-xl text-white inline-flex mb-5`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Kullanım Alanları
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Perakende sektörünün farklı kollarında güvenilir dijital etiket çözümleri
              </p>
              <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {useCases.map((useCase, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="group bg-gray-800 rounded-2xl p-7 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700 hover:border-red-500/40 transform hover:-translate-y-1">
                  <div className={`w-16 h-16 bg-gradient-to-br ${useCase.color} rounded-2xl flex items-center justify-center mb-5 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">{useCase.icon}</div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{useCase.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{useCase.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Nasıl Çalışır?
              </h2>
              <p className="text-lg text-gray-300">
                Basit kurulum, güçlü sonuçlar
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Kurulum", description: "Etiketler raflara yerleştirilir, merkezi baz istasyonu kurulur." },
              { step: "2", title: "Entegrasyon", description: "Mevcut POS/ERP sisteminizle bağlantı kurulur, ürün verileri aktarılır." },
              { step: "3", title: "Yönetim", description: "Kontrol panelinden fiyat ve içerik güncellemeleri yapılır." },
              { step: "4", title: "Güncelleme", description: "Değişiklikler saniyeler içinde tüm etiketlere kablosuz olarak iletilir." }
            ].map((step, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="text-center group">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto group-hover:scale-110 transition-transform duration-300">
                      {step.step}
                    </div>
                    {index < 3 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-600"></div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{step.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimation animation="fadeIn">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-10 md:p-14 border border-gray-700 shadow-2xl space-y-8">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto">
                <Wifi className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Mağazanızı Dijitalleştirmeye Hazır mısınız?
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Ücretsiz demo ve keşif toplantısı için hemen iletişime geçin. Uzman ekibimiz ihtiyaçlarınıza en uygun ESL çözümünü tasarlasın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/iletisim"
                  className="inline-flex items-center justify-center px-8 py-4 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Demo Talep Et
                </Link>
                <Link
                  to="/iletisim"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Teklif Al
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default ElectronicShelfLabelsPage;
