import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle, User, Building, Settings, Award, Star, Users, TrendingUp, Lightbulb } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';
import SEOHead from '../components/SEOHead';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const services = [
    'Insert Tasarım & Baskı',
    'Katalog Hazırlama',
    'Dağıtım Planlama',
    'Reklam Danışmanlığı',
    'Diğer'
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
        title="İletişim - Arge Reklam"
        description="Arge Reklam ile iletişime geçin. Telefon: +90 533 592 93 13, E-posta: info@argereklam.com. Ücretsiz teklif alın."
        keywords="arge reklam iletişim, reklam ajansı telefon, insert teklif, İstanbul matbaa iletişim"
        url="/iletisim"
      />
      {/* Hero Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollAnimation animation="fadeIn">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-6">
                <Phone className="w-4 h-4 mr-2" />
                7/24 Destek
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                İletişim
              </h1>
              <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
                Projeleriniz için hemen bizimle iletişime geçin. 
                Uzman ekibimiz size en uygun çözümü sunmaya hazır.
              </p>
            </ScrollAnimation>
          </div>

          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Phone className="w-8 h-8" />,
                title: "Telefon",
                info: "+90 533 592 93 13",
                description: "Hemen arayın, anında destek alın"
              },
              {
                icon: <MessageCircle className="w-8 h-8" />,
                title: "WhatsApp",
                info: "Anında Mesaj",
                description: "7/24 WhatsApp desteği"
              },
              {
                icon: <Mail className="w-8 h-8" />,
                title: "E-posta",
                info: "info@argereklam.com",
                description: "24 saat içinde yanıt garantisi"
              }
            ].map((contact, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center hover-card">
                  <div className="flex justify-center mb-4 text-white">
                    {contact.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{contact.title}</h3>
                  <p className="text-red-100 font-semibold mb-2">{contact.info}</p>
                  <p className="text-red-200 text-sm">{contact.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <ScrollAnimation animation="slideRight" delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Projeniz İçin Teklif Alın
                  </h2>
                  <p className="text-lg text-gray-300">
                    Detaylı bilgi vererek size özel teklif hazırlayalım. 
                    Tüm alanlar zorunludur ve 24 saat içinde geri dönüş yapıyoruz.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Adınız Soyadınız *"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="company"
                        placeholder="Şirket Adı"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        placeholder="E-posta Adresiniz *"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Telefon Numaranız *"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Hizmet Seçin *</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Konu"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder="Proje detaylarınız, beklentileriniz ve özel istekleriniz... *"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 resize-none"
                  ></textarea>

                  <button
                    type="submit"
                    disabled={isSubmitted}
                    className={`w-full py-4 px-6 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 ${
                      isSubmitted 
                        ? 'bg-green-600 text-white' 
                        : 'bg-red-600 text-white hover:bg-red-700 hover-button'
                    }`}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        Mesajınız Gönderildi!
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Teklif Talebimi Gönder
                      </>
                    )}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    * Zorunlu alanlar. Kişisel verileriniz KVKK kapsamında korunmaktadır.
                  </p>
                </form>
              </div>
            </ScrollAnimation>

            {/* Contact Information */}
            <ScrollAnimation animation="slideLeft" delay={0.3}>
              <div className="space-y-8">
                {/* Office Info */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-2xl shadow-lg hover-card border border-gray-600">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <MapPin className="w-6 h-6 text-red-600 mr-3" />
                    Ofis Bilgileri
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                      <Phone className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-bold text-gray-900 mb-1">Telefon</div>
                        <div className="text-gray-600">+90 533 592 93 13</div>
                        <div className="text-sm text-gray-500">Pazartesi-Cuma: 09:00-18:00</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                      <Mail className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-bold text-gray-900 mb-1">E-posta</div>
                        <div className="text-gray-600">info@argereklam.com</div>
                        <div className="text-gray-600">destek@argereklam.com</div>
                        <div className="text-sm text-gray-500">24 saat içinde yanıt</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                      <MapPin className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-bold text-gray-900 mb-1">Adres</div>
                        <div className="text-gray-600">Anadolu Caddesi No:41/1 MyPlaza Kat 18 Daire 18001</div>
                        <div className="text-gray-600">Bayraklı/İzmir</div>
                        <div className="text-sm text-gray-500">Randevu ile ziyaret</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-2xl shadow-lg border border-gray-600 hover-card">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <MessageCircle className="w-6 h-6 text-green-600 mr-3" />
                    Hızlı İletişim
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Acil durumlar ve hızlı sorular için WhatsApp üzerinden 7/24 ulaşabilirsiniz.
                  </p>
                  <a
                    href="https://wa.me/905XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover-button w-full justify-center"
                  >
                    <MessageCircle className="w-6 h-6" />
                    WhatsApp ile Anında İletişim
                  </a>
                </div>

                {/* Working Hours */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-2xl shadow-lg border border-gray-600 hover-card">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <Clock className="w-6 h-6 text-blue-600 mr-3" />
                    Çalışma Saatleri
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                      <span className="font-medium text-gray-900">Pazartesi - Cuma:</span>
                      <span className="font-bold text-blue-600">09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                      <span className="font-medium text-gray-900">Cumartesi:</span>
                      <span className="font-bold text-blue-600">09:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                      <span className="font-medium text-gray-900">Pazar:</span>
                      <span className="font-bold text-gray-500">Kapalı</span>
                    </div>
                    <div className="text-center mt-4 p-3 bg-green-100 rounded-lg border border-green-200">
                      <span className="text-green-800 font-semibold text-sm">
                        🚨 Acil Durumlar: 7/24 WhatsApp Desteği
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fadeIn">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Sık Sorulan Sorular
              </h2>
              <p className="text-lg text-gray-300">
                Müşterilerimizin en çok merak ettiği konular
              </p>
            </div>
          </ScrollAnimation>

          <div className="space-y-6">
            {[
              {
                question: "Teklif almak için ücret ödüyor muyum?",
                answer: "Hayır, tüm tekliflerimiz ücretsizdir. Proje detaylarınızı paylaştıktan sonra 24 saat içinde size özel teklif hazırlıyoruz."
              },
              {
                question: "Minimum sipariş miktarı var mı?",
                answer: "Hayır, minimum sipariş miktarımız yoktur. Küçük işletmelerden büyük şirketlere kadar her ölçekte projeye hizmet veriyoruz."
              },
              {
                question: "Teslimat süresi ne kadar?",
                answer: "Standart projeler için 3-5 iş günü, acil projeler için 24-48 saat teslimat süresi sunuyoruz. Proje karmaşıklığına göre süre değişebilir."
              },
              {
                question: "Revizyon hakkım var mı?",
                answer: "Evet, tasarım aşamasında sınırsız revizyon hakkınız bulunmaktadır. Memnun kalana kadar çalışmaya devam ediyoruz."
              },
              {
                question: "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
                answer: "Nakit, kredi kartı, banka havalesi ve çek ile ödeme kabul ediyoruz. Kurumsal müşterilerimize özel ödeme koşulları sunuyoruz."
              }
            ].map((faq, index) => (
              <ScrollAnimation key={index} animation="slideUp" delay={index * 0.1}>
                <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover-card border border-gray-700">
                  <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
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

export default ContactPage;