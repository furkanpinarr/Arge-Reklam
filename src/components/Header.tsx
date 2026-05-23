import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { path: '/', label: 'Ana Sayfa' },
    { path: '/hakkimizda', label: 'Hakkımızda' },
    {
      path: '/hizmetler',
      label: 'Hizmetler',
      dropdown: [
        { path: '/hizmetler#insert', label: 'Insert Tasarım & Baskı' },
        { path: '/hizmetler#social-media', label: 'Sosyal Medya Danışmanlığı' },
        { path: '/hizmetler#ai-advertising', label: 'Yapay Zeka Destekli Reklamcılık' },
        { path: '/matbaa', label: 'Matbaa Hizmetleri' },
        { path: '/hizmetler#ambalaj', label: 'Ambalaj Hizmetleri' }
      ]
    },
    { path: '/matbaa', label: 'Matbaa' },
    { path: '/elektronik-raf-etiketleri', label: 'Elektronik Raf Etiketleri' },
    { path: '/iletisim', label: 'İletişim' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrollY > 50 
        ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100' 
        : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img 
              src="/c2331dc6-8a25-433c-8c8e-816cc0134c09.JPG" 
              alt="Arge Reklam Logo" 
              className="h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div 
                key={item.path} 
                className="relative group"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.path)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link 
                  to={item.path}
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-300 relative ${
                    location.pathname === item.path
                      ? 'text-red-600 bg-red-50'
                      : 'text-gray-700 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-300 ${
                      activeDropdown === item.path ? 'rotate-180' : ''
                    }`} />
                  )}
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-red-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                </Link>

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 transition-all duration-300 ${
                    activeDropdown === item.path 
                      ? 'opacity-100 visible translate-y-0' 
                      : 'opacity-0 invisible -translate-y-2'
                  }`}>
                    {item.dropdown.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.path}
                        to={dropdownItem.path}
                        className="block px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 transition-colors duration-200 border-l-2 border-transparent hover:border-red-600"
                      >
                        {dropdownItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/iletisim"
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Teklif Al
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden transition-all duration-300 ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      } overflow-hidden bg-white/95 backdrop-blur-lg border-t border-gray-100`}>
        <div className="px-4 py-2 space-y-1">
          {navigationItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                location.pathname === item.path
                  ? 'text-red-600 bg-red-50'
                  : 'text-gray-700 hover:text-red-600 hover:bg-red-50'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/iletisim"
            onClick={() => setIsMenuOpen(false)}
            className="block mx-4 mt-4 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-red-700 transition-colors duration-200"
          >
            Teklif Al
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;