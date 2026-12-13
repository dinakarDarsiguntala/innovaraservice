import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustMetrics from './components/TrustMetrics';
import PillarsSection from './components/PillarsSection';
import ProductsSection from './components/ProductsSection';
import DeliveryLifecycle from './components/DeliveryLifecycle';
import CorporateGovernance from './components/CorporateGovernance';
import ContactGoogleForm from './components/ContactGoogleForm';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [preselectedProduct, setPreselectedProduct] = useState('Google Workspace');

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilterCategory = (category) => {
    setActiveCategory(category);
    scrollToSection('products');
  };

  const handleSelectProduct = (product) => {
    setActiveCategory('all');
    if (product?.id) {
      const target = document.getElementById(`service-${product.id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    scrollToSection('products');
  };

  const handleRequestQuote = (productName) => {
    if (productName) {
      setPreselectedProduct(productName);
    }
    scrollToSection('contact');
  };

  return (
    <div>
      <Navbar onNavigate={scrollToSection} />

      <main>
        <Hero
          onExploreProducts={() => scrollToSection('products')}
          onRequestQuote={() => handleRequestQuote('Google Workspace')}
          onSelectProduct={handleSelectProduct}
        />

        <TrustMetrics />

        <PillarsSection onFilterCategory={handleFilterCategory} />

        <ProductsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onRequestQuote={handleRequestQuote}
        />

        <DeliveryLifecycle />

        <CorporateGovernance
          onConsultClick={() => handleRequestQuote('Multiple Solutions / Full IT Bundle')}
        />

        <ContactGoogleForm preselectedProduct={preselectedProduct} />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectProduct={handleSelectProduct}
      />

      <WhatsAppFloat />
    </div>
  );
}
