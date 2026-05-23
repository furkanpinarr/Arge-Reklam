import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import ScrollAnimation from './ScrollAnimation';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <ScrollAnimation animation="fadeIn">
            <div className="space-y-4">
              <div className="flex items-center">
                <img 
                  src="/c2331dc6-8a25-433c-8c8e-816cc0134c09.JPG" 
                  alt="Arge Reklam Logo" 
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-gray-400 leading-relaxed">
                Reklam danışmanlık ve matbaada 25+ yıllık tecrübe ile güvenilir çözüm ortağınız.
                Hız, kalite ve güvenilirlik.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover-subtle">
                  <span className="text-white font-bold">A</span>
                </div>
                <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover-subtle">
                  <span className="text-white font-bold">R</span>
                </div>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeIn" delay={0.1}>
            <div>
              <h4 className="text-lg font-bold mb-6 text-red-400">Hızlı Linkler</h4>
              <div className="space-y-3">
                {[
                  { path: '/', label: 'Ana Sayfa' },
                  { path: '/hakkimizda', label: 'Hakkımızda' },
                  { path: '/hizmetler', label: 'Hizmetler' },
                  { path: '/iletisim', label: 'İletişim' }
                ].map((item) => (
                  <Link 
                    key={item.path}
                    to={item.path}
                    className="block text-gray-400 hover:text-red-400 transition-all duration-300 hover:translate-x-1 transform"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeIn" delay={0.2}>
            <div>
              <h4 className="text-lg font-bold mb-6 text-red-400">Hizmetlerimiz</h4>
              <div className="space-y-3 text-gray-400">
                <div className="hover:text-red-400 transition-all duration-300 hover:translate-x-1 transform cursor-pointer">Insert Tasarım & Baskı</div>
                <div className="hover:text-red-400 transition-all duration-300 hover:translate-x-1 transform cursor-pointer">Sosyal Medya Danışmanlığı</div>
                <div className="hover:text-red-400 transition-all duration-300 hover:translate-x-1 transform cursor-pointer">Yapay Zeka Destekli Reklamcılık</div>
                <div className="hover:text-red-400 transition-all duration-300 hover:translate-x-1 transform cursor-pointer">Elektronik Ürün Etiketleri</div>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeIn" delay={0.3}>
            <div>
              <h4 className="text-lg font-bold mb-6 text-red-400">İletişim</h4>
              <div className="space-y-4 text-gray-400">
                <div className="flex items-center gap-3 hover:text-red-400 transition-colors duration-300 cursor-pointer">
                  <Phone className="w-5 h-5 text-red-600" />
                  <span>+90 533 592 93 13</span>
                </div>
                <div className="flex items-center gap-3 hover:text-red-400 transition-colors duration-300 cursor-pointer">
                  <Mail className="w-5 h-5 text-red-600" />
                  <span>info@argereklam.com</span>
                </div>
                <div className="flex items-center gap-3 hover:text-red-400 transition-colors duration-300 cursor-pointer">
                  <MapPin className="w-5 h-5 text-red-600" />
                  <span>Anadolu Caddesi No:41/1 MyPlaza Kat 18 Daire 18001 Bayraklı/İzmir</span>
                </div>
                <div className="pt-4">
                  <a
                    href="https://wa.me/905XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-sm hover-button"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>

        <ScrollAnimation animation="fadeIn" delay={0.4}>
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-center md:text-left">
                &copy; 2024 Arge Reklam. Tüm hakları saklıdır.
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <span className="hover:text-red-400 transition-colors duration-300 cursor-pointer">Gizlilik Politikası</span>
                <span className="hover:text-red-400 transition-colors duration-300 cursor-pointer">Kullanım Şartları</span>
                <span className="hover:text-red-400 transition-colors duration-300 cursor-pointer">KVKK</span>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </footer>
  );
};

export default Footer;