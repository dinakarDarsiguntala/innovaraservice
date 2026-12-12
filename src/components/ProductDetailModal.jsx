import React from 'react';
import { X, CheckCircle2, ArrowRight, Clock, Users } from 'lucide-react';
import ProductIcon from './ProductIcon';

export default function ProductDetailModal({ product, onClose, onRequestQuote }) {
  if (!product) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="product-title-wrap">
            <ProductIcon id={product.id} accent={product.accent} size={24} />
            <div>
              <span className="product-number">
                Product {product.number} • {product.categoryLabel}
              </span>
              <h3 id="modal-product-title" style={{ fontSize: '1.45rem' }}>
                {product.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close product details"
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ color: 'var(--slate-600)', marginBottom: '18px' }}>
          {product.summary}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              background: 'var(--surface)',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid var(--slate-200)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.78rem',
                color: 'var(--slate-500)',
                fontWeight: 600,
              }}
            >
              <Clock size={14} /> Typical Deployment
            </div>
            <div style={{ fontWeight: 700, marginTop: '4px' }}>
              {product.deploymentTime}
            </div>
          </div>

          <div
            style={{
              background: 'var(--surface)',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid var(--slate-200)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.78rem',
                color: 'var(--slate-500)',
                fontWeight: 600,
              }}
            >
              <Users size={14} /> Best Suited For
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.88rem', marginTop: '4px' }}>
              {product.idealFor}
            </div>
          </div>
        </div>

        <h4 style={{ marginBottom: '10px', fontSize: '0.98rem' }}>
          Included Capabilities &amp; Innovara Delivery
        </h4>
        <ul className="product-highlights" style={{ marginBottom: '24px' }}>
          {product.highlights.map((item) => (
            <li key={item}>
              <CheckCircle2 size={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onRequestQuote(product.name);
            }}
          >
            Inquire About {product.name} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
