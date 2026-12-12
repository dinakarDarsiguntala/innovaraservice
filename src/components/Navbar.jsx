import React, { useState } from 'react';
import { Cloud, Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (sectionId) => {
    setMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleNav('top');
          }}
        >
          <div className="brand-mark">
            <Cloud size={22} />
          </div>
          <div>
            <span>{siteConfig.companyName}</span>
            <span className="brand-sub">Cloud &amp; Cyber Solutions</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <button className="nav-link" onClick={() => handleNav('pillars')}>
            Solutions
          </button>
          <button className="nav-link" onClick={() => handleNav('products')}>
            Products (10)
          </button>
          <button className="nav-link" onClick={() => handleNav('lifecycle')}>
            Managed Services
          </button>
          <button className="nav-link" onClick={() => handleNav('governance')}>
            About &amp; Governance
          </button>
          <button className="nav-link" onClick={() => handleNav('contact')}>
            Contact Us
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="btn btn-primary"
            onClick={() => handleNav('contact')}
          >
            Request Consultation <ArrowRight size={16} />
          </button>
        </div>

        <button
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <button className="nav-link" onClick={() => handleNav('pillars')}>
            Solutions
          </button>
          <button className="nav-link" onClick={() => handleNav('products')}>
            Products (10)
          </button>
          <button className="nav-link" onClick={() => handleNav('lifecycle')}>
            Managed Services
          </button>
          <button className="nav-link" onClick={() => handleNav('governance')}>
            About &amp; Governance
          </button>
          <button className="nav-link" onClick={() => handleNav('contact')}>
            Contact Us
          </button>
          <button
            className="btn btn-primary"
            onClick={() => handleNav('contact')}
          >
            Request Consultation <ArrowRight size={16} />
          </button>
        </div>
      )}
    </header>
  );
}
