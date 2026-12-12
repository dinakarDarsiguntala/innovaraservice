import React from 'react';
import { Cloud } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { products } from '../data/products';

export default function Footer({ onNavigate, onSelectProduct }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div
              className="brand"
              style={{ color: '#ffffff', marginBottom: '12px' }}
            >
              <div className="brand-mark">
                <Cloud size={20} />
              </div>
              <span>{siteConfig.companyName}</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: '320px' }}>
              Enterprise cloud transformation, productivity licensing,
              cybersecurity, identity, and backup partner helping businesses
              scale securely without complexity.
            </p>
          </div>

          <div>
            <h4>Productivity &amp; Security</h4>
            <ul className="footer-links">
              {products
                .filter((p) => p.category !== 'cloud')
                .map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => onSelectProduct(p)}>
                      {p.name}
                    </button>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h4>Cloud &amp; Servers</h4>
            <ul className="footer-links">
              {products
                .filter((p) => p.category === 'cloud')
                .map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => onSelectProduct(p)}>
                      {p.name}
                    </button>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onNavigate('pillars')}>
                  3-Pillar Solutions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('products')}>
                  All 10 Products
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('lifecycle')}>
                  Managed Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('governance')}>
                  Corporate Governance
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')}>
                  Contact Us (Google Form)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig.companyName}. Informational
            Portfolio Website.
          </span>
          <span>
            Google Workspace • Microsoft 365 • Cloud Server • Zoho • AWS •
            Azure • Cyber Secure • Acronis • JumpCloud • GCP
          </span>
        </div>
      </div>
    </footer>
  );
}
