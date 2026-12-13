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

export default function ProductIcon({ id, accent, size = 22 }) {
  const Icon = iconMap[id] || Cloud;
  return (
    <div
      className="product-icon-box"
      style={{
        background: 'linear-gradient(135deg, #1d4ed8, #0d9488)',
      }}
    >
      <Icon size={size} />
    </div>
  );
}
