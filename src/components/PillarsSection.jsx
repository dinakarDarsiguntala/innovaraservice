import React from 'react';
import { threePillars } from '../data/companyData';

export default function PillarsSection({ onFilterCategory }) {
  const categoryForPillar = {
    smarter: 'productivity',
    safer: 'security',
    scalable: 'cloud',
  };

  return (
    <section id="pillars" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="eyebrow">The Innovara Framework</span>
          <h2 className="section-title">
            Smarter Workplaces. Safer Security. Scalable Cloud.
          </h2>
          <p className="section-subtitle">
            Structured around end-to-end enterprise IT transformation—uniting
            cloud productivity, resilient infrastructure, and proactive cyber
            defense under one roof.
          </p>
        </div>

        <div className="pillars-grid">
          {threePillars.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <span className="pillar-tag">{pillar.tag}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <div className="pillar-chips">
                {pillar.products.map((p) => (
                  <span key={p} className="chip">
                    {p}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onFilterCategory(categoryForPillar[pillar.id])}
              >
                Explore Category
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
