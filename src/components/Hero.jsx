import React from 'react';
import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { products } from '../data/products';
import ProductIcon from './ProductIcon';

export default function Hero({ onExploreProducts, onRequestQuote, onSelectProduct }) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <Shield size={15} />
            <span>Enterprise Cloud, Productivity &amp; Cyber Resilience Partner</span>
          </div>

          <h1>
            Powering Modern Enterprises with{' '}
            <span className="hero-highlight">Cloud, Workspace &amp; Security</span>
          </h1>

          <p className="hero-lead">
            <strong>Innovara Service</strong> helps organizations modernize email,
            multi-cloud servers, identity, and cyber protection across 10 proven
            platforms—delivered with zero-downtime migration and 24/7 managed support.
          </p>

          <div className="hero-cta">
            <button className="btn btn-primary" onClick={onExploreProducts}>
              Explore All 10 Products <ArrowRight size={17} />
            </button>
            <button className="btn btn-ghost-light" onClick={onRequestQuote}>
              Contact via Google Form
            </button>
          </div>

          <div className="hero-badges">
            <span>
              <CheckCircle2 size={16} color="#34d399" /> Zero-Downtime Migration
            </span>
            <span>
              <CheckCircle2 size={16} color="#34d399" /> Multi-Cloud Certified
            </span>
            <span>
              <CheckCircle2 size={16} color="#34d399" /> 24/7 Managed SLA
            </span>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-panel-header">
            <span className="hero-panel-title">Innovara 10-Product Ecosystem</span>
            <span className="live-dot">Ready to Deploy</span>
          </div>

          <div className="hero-stack-grid">
            {products.map((item) => (
              <button
                key={item.id}
                type="button"
                className="hero-stack-item"
                onClick={() => onSelectProduct(item)}
              >
                <ProductIcon id={item.id} accent={item.accent} size={18} />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
