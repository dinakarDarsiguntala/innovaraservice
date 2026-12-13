import React, { useState } from 'react';
import { ShieldCheck, ChevronDown, ChevronUp, Building2 } from 'lucide-react';
import { governancePillars, industries, faqs } from '../data/companyData';

export default function CorporateGovernance({ onConsultClick }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section id="governance" className="section">
        <div className="container split-grid">
          <div>
            <div className="section-header" style={{ marginBottom: '28px' }}>
              <span className="eyebrow">Corporate Trust &amp; Governance</span>
              <h2 className="section-title">
                Built for Enterprise Accountability &amp; Long-Term Scale
              </h2>
              <p className="section-subtitle">
                Like top-tier technology distributors and cloud partners,
                Innovara Service combines commercial clarity with deep technical
                governance across every engagement.
              </p>
            </div>

            <div className="governance-list">
              {governancePillars.map((item) => (
                <div key={item.title} className="governance-item">
                  <div className="governance-icon">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="industries-box">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '8px',
              }}
            >
              <Building2 size={22} color="#1d4ed8" />
              <h3 style={{ fontSize: '1.25rem' }}>Industries We Empower</h3>
            </div>
            <p style={{ color: 'var(--slate-600)', fontSize: '0.93rem' }}>
              Tailored licensing, cloud server hosting, backup, and zero-trust
              security architectures designed for sector-specific compliance.
            </p>

            <div className="industries-grid">
              {industries.map((industry) => (
                <div key={industry} className="industry-pill">
                  {industry}
                </div>
              ))}
            </div>

            <div
              style={{
                background: 'var(--royal-50)',
                borderRadius: '12px',
                padding: '18px',
                border: '1px solid var(--royal-200)',
              }}
            >
              <h4 style={{ fontSize: '1rem', marginBottom: '6px' }}>
                Need a Multi-Product Bundle?
              </h4>
              <p
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--slate-700)',
                  marginBottom: '12px',
                }}
              >
                Combine Google Workspace or Microsoft 365 with JumpCloud SSO,
                Cyber Secure, and Acronis Backup in one unified roadmap.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={onConsultClick}
              >
                Talk to Our Solutions Team
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted" aria-label="Frequently Asked Questions">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Quick Answers</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
