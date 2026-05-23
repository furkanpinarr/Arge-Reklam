import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import SustainabilityPage from './pages/SustainabilityPage';
import AiAdvertisingPage from './pages/AiAdvertisingPage';
import MinimalistDesignPage from './pages/MinimalistDesignPage';
import MatbaaPage from './pages/MatbaaPage';
import AmbalajPage from './pages/AmbalajPage';
import ElectronicLabelsPage from './pages/ElectronicLabelsPage';
import ElectronicShelfLabelsPage from './pages/ElectronicShelfLabelsPage';
import StickyCtaButton from './components/StickyCtaButton';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <StickyCtaButton />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hakkimizda" element={<AboutPage />} />
            <Route path="/hizmetler" element={<ServicesPage />} />
            <Route path="/iletisim" element={<ContactPage />} />
            <Route path="/surdurulebilirlik" element={<SustainabilityPage />} />
            <Route path="/yapay-zeka-reklamcilik" element={<AiAdvertisingPage />} />
            <Route path="/minimalist-tasarim" element={<MinimalistDesignPage />} />
            <Route path="/matbaa" element={<MatbaaPage />} />
            <Route path="/ambalaj" element={<AmbalajPage />} />
            <Route path="/elektronik-etiketler" element={<ElectronicLabelsPage />} />
            <Route path="/elektronik-raf-etiketleri" element={<ElectronicShelfLabelsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;