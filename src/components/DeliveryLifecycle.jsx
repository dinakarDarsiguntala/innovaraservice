import React from 'react';
import { deliveryLifecycle } from '../data/companyData';

export default function DeliveryLifecycle() {
  return (
    <section id="lifecycle" className="section section-dark">
      <div className="container">
        <div className="section-header center">
          <span className="eyebrow">Managed Cloud Methodology</span>
          <h2 className="section-title">
            From Architecture Blueprint to 24/7 Operations
          </h2>
          <p className="section-subtitle">
            Inspired by leading enterprise system integrators, our 4-stage
            delivery model ensures predictable timelines, clean security
            handover, and responsive post-deployment care.
          </p>
        </div>

        <div className="lifecycle-grid">
          {deliveryLifecycle.map((stage) => (
            <div key={stage.step} className="lifecycle-card">
              <span className="lifecycle-step">STAGE {stage.step}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
