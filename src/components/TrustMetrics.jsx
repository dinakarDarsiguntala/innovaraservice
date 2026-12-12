import React from 'react';
import { trustMetrics } from '../data/companyData';

export default function TrustMetrics() {
  return (
    <section className="metrics-strip" aria-label="Key Service Metrics">
      <div className="container metrics-grid">
        {trustMetrics.map((metric) => (
          <div key={metric.label} className="metric-card">
            <span className="metric-value">{metric.value}</span>
            <span className="metric-label">{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
