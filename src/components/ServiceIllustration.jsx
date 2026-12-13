import React from 'react';
import {
  Mail,
  Briefcase,
  Server,
  Layers,
  Cloud,
  CloudCog,
  ShieldCheck,
  HardDriveDownload,
  KeyRound,
  Cpu,
} from 'lucide-react';

const iconMap = {
  'google-workspace': Mail,
  'microsoft-365': Briefcase,
  'cloud-server': Server,
  zoho: Layers,
  aws: Cloud,
  azure: CloudCog,
  'cyber-secure': ShieldCheck,
  'acronis-backup': HardDriveDownload,
  jumpcloud: KeyRound,
  gcp: Cpu,
};

export default function ServiceIllustration({ product }) {
  const Icon = iconMap[product.id] || Cloud;

  return (
    <div className="service-visual">
      <div className="service-visual-bar">
        <div className="service-visual-brand">
          <span className="service-visual-icon">
            <Icon size={16} />
          </span>
          <div>
            <span className="service-visual-kicker">INNOVARA SERVICE</span>
            <span className="service-visual-name">
              {product.number}. {product.name}
            </span>
          </div>
        </div>
        <span className="service-visual-pill">{product.categoryLabel}</span>
      </div>

      <div className="service-visual-img-wrap">
        <img
          src={product.image}
          alt={`${product.name} — ${product.headline}`}
          className="service-visual-img"
          loading="lazy"
        />
      </div>
    </div>
  );
}
