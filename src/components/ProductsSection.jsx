import React from 'react';
import { CheckCircle2, Search, ArrowRight, Info } from 'lucide-react';
import { productCategories, products } from '../data/products';
import ProductIcon from './ProductIcon';

export default function ProductsSection({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  onRequestQuote,
}) {
  const filtered = products.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.shortTag.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="section section-muted">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our 10 Core Solutions</span>
          <h2 className="section-title">
            Enterprise Product &amp; Cloud Portfolio
          </h2>
          <p className="section-subtitle">
            Browse all 10 solutions offered by Innovara Service. Click any
            solution for deployment specifications or request pricing directly
            via our Contact Us Google Form.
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

          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products (AWS, Zoho, Acronis...)"
              aria-label="Search products"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="industries-box" style={{ textAlign: 'center' }}>
            <h3>No matching products found</h3>
            <p style={{ color: 'var(--slate-600)', margin: '8px 0 16px' }}>
              Try clearing your search or switching back to All 10 Solutions.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
              }}
            >
              Show All 10 Solutions
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-card-top">
                  <div className="product-title-wrap">
                    <ProductIcon id={product.id} accent={product.accent} />
                    <div>
                      <span className="product-number">
                        Product {product.number} • {product.shortTag}
                      </span>
                      <h3>{product.name}</h3>
                    </div>
                  </div>
                  <span className="product-badge">{product.badge}</span>
                </div>

                <p className="product-summary">{product.summary}</p>

                <ul className="product-highlights">
                  {product.highlights.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="product-card-footer">
                  <div className="product-meta">
                    Deploy: <strong>{product.deploymentTime}</strong>
                  </div>
                  <div className="product-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onSelectProduct(product)}
                    >
                      <Info size={14} /> Details
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onRequestQuote(product.name)}
                    >
                      Get Quote <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
