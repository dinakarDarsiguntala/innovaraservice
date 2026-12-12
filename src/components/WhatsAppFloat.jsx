import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function WhatsAppFloat() {
  const cleanNumber = siteConfig.whatsappIntegration.number.replace(/\D/g, '');
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    siteConfig.whatsappIntegration.defaultGreeting
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Innovara Service on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
      <span>WhatsApp Us</span>
    </a>
  );
}
