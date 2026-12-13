import React from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { productCategories, products } from '../data/products';
import ServiceIllustration from './ServiceIllustration';

export default function ProductsSection({
  activeCategory,
  onCategoryChange,
  onRequestQuote,
}) {
  const filtered = products.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <section id="products" className="section section-muted">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our 10 Core Solutions</span>
          <h2 className="section-title">
            Enterprise Product &amp; Cloud Portfolio
          </h2>
          <p className="section-subtitle">
            Explore all 10 enterprise solutions delivered by Innovara Service—each
            engineered with unified security, deployment clarity, and 24/7 managed support.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Product Categories">
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-tab ${
                  activeCategory === cat.id ? 'active' : ''
                }`}
                onClick={() => onCategoryChange(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="services-alternating">
          {filtered.map((product, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={product.id}
                id={`service-${product.id}`}
                className={`service-row ${
                  isReversed ? 'service-row--reverse' : ''
                }`}
              >
                <div className="service-content">
                  <div className="service-content-top">
                    <span className="service-product-name">
                      {product.number} • {product.name}
                    </span>
                    <span className="product-badge">{product.badge}</span>
                  </div>

                  <h3>{product.headline}</h3>
                  <p className="product-summary">{product.summary}</p>

                  <div>
                    <div className="service-features-label">
                      Key Features &amp; Customer Benefits
                    </div>
                    <ul className="product-highlights">
                      {product.highlights.map((point) => (
                        <li key={point}>
                          <CheckCircle2 size={16} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-benefit-note">
                    <Sparkles size={15} />
                    <span>
                      <strong>Customer Benefit:</strong> {product.customerBenefit}
                    </span>
                  </div>

                  <div className="service-cta-row">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onRequestQuote(product.name)}
                    >
                      Get a Quote <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <ServiceIllustration product={product} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
