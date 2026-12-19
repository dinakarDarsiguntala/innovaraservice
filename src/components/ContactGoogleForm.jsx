import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  Clock,
  Send,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { products } from '../data/products';

export default function ContactGoogleForm({ preselectedProduct }) {
  const { emailIntegration, whatsappIntegration } = siteConfig;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState('');
  const [formState, setFormState] = useState({
    fullName: '',
    customerType: 'Company',
    company: '',
    email: '',
    phone: '',
    product: preselectedProduct || 'Google Workspace',
    otherProduct: '',
    teamSize: '10 - 50 Users',
    details: '',
  });

  useEffect(() => {
    if (preselectedProduct) {
      setFormState((prev) => ({ ...prev, product: preselectedProduct }));
    }
  }, [preselectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'customerType' && value !== 'Company' ? { company: '' } : {}),
      ...(name === 'product' && value !== 'Other' ? { otherProduct: '' } : {}),
    }));
  };

  const getSelectedProductLabel = () =>
    formState.product === 'Other'
      ? `Other - ${formState.otherProduct.trim() || 'Custom Requirement'}`
      : formState.product;

  const buildSummaryText = () =>
    [
      `*New Inquiry — ${siteConfig.companyName}*`,
      `Name: ${formState.fullName}`,
      `Type: ${formState.customerType}`,
      ...(formState.customerType === 'Company'
        ? [`Company: ${formState.company}`]
        : []),
      `Email: ${formState.email}`,
      `Phone: ${formState.phone}`,
      `Product: ${getSelectedProductLabel()}`,
      `Users / Workload: ${formState.teamSize}`,
      `Requirements: ${formState.details || 'N/A'}`,
    ].join('\n');

  // Submit handler: opens official WhatsApp (wa.me) pre-filled with inquiry details
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const cleanNumber = whatsappIntegration.number.replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
      buildSummaryText()
    )}`;

    // Open synchronously in user gesture so browsers do not block the tab.
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setWhatsappFallbackUrl(waUrl);
    setStatusMessage(
      'Thank you! WhatsApp has opened with your submitted details — please tap Send in WhatsApp so our customer service team receives your inquiry.'
    );
    setFormState({
      fullName: '',
      customerType: 'Company',
      company: '',
      email: '',
      phone: '',
      product: preselectedProduct || 'Google Workspace',
      otherProduct: '',
      teamSize: '10 - 50 Users',
      details: '',
    });
    setIsSubmitting(false);
  };

  const cleanWaNumber = whatsappIntegration.number.replace(/\D/g, '');

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="eyebrow">Contact Us</span>
          <h2 className="section-title">
            Share Your Details with Innovara Service
          </h2>
          <p className="section-subtitle">
            {emailIntegration.enabled
              ? 'Submit your details once and it triggers both direct Email and WhatsApp delivery.'
              : 'Submit your details below and our customer service team will connect with you shortly via WhatsApp or phone.'}
          </p>
        </div>

        <div className="contact-grid">
          <aside className="contact-info-card">
            <div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
                Direct Enterprise Desk
              </h3>
              <p>
                {emailIntegration.enabled
                  ? 'Every inquiry routes to your configured Email ID and WhatsApp number without maintaining any database.'
                  : 'Every inquiry routes directly to our WhatsApp and support desk so we can respond quickly.'}
              </p>
            </div>

            <div className="contact-detail-list">
              {emailIntegration.enabled && (
                <div className="contact-detail">
                  <div className="contact-detail-icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <strong>Email Integration</strong>
                    <span>{emailIntegration.receiverEmail}</span>
                  </div>
                </div>
              )}

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <strong>WhatsApp Integration</strong>
                  <span>+{cleanWaNumber}</span>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <strong>Phone Consultation</strong>
                  <span>{siteConfig.phone}</span>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Clock size={18} />
                </div>
                <div>
                  <strong>Support Hours</strong>
                  <span>{siteConfig.businessHours}</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="form-panel">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '18px' }}>
              Contact Inquiry Form
            </h3>

            <form className="inquiry-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Aarav Sharma"
                  />
                </div>
                <div className="field">
                  <label htmlFor="customerType">Account Type *</label>
                  <select
                    id="customerType"
                    name="customerType"
                    value={formState.customerType}
                    onChange={handleChange}
                  >
                    <option value="Company">Company</option>
                    <option value="Individual">Individual</option>
                  </select>
                </div>
              </div>

              {formState.customerType === 'Company' && (
                <div className="field">
                  <label htmlFor="company">Company Name *</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={formState.company}
                    onChange={handleChange}
                    placeholder="e.g. Acme Technologies Pvt Ltd"
                  />
                </div>
              )}

              <div className="form-row">
                <div className="field">
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone / WhatsApp *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="product">Product of Interest</label>
                  <select
                    id="product"
                    name="product"
                    value={formState.product}
                    onChange={handleChange}
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.number}. {p.name}
                      </option>
                    ))}
                    <option value="Multiple Solutions / Full IT Bundle">
                      Multiple Solutions / Full IT Bundle
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="teamSize">Users / Server Count</label>
                  <select
                    id="teamSize"
                    name="teamSize"
                    value={formState.teamSize}
                    onChange={handleChange}
                  >
                    <option value="1 - 10 Users">1 – 10 Users</option>
                    <option value="10 - 50 Users">10 – 50 Users</option>
                    <option value="50 - 250 Users">50 – 250 Users</option>
                    <option value="250+ Enterprise">
                      250+ Enterprise Users
                    </option>
                  </select>
                </div>
              </div>

              {formState.product === 'Other' && (
                <div className="field">
                  <label htmlFor="otherProduct">
                    Specify Product / Service Needed *
                  </label>
                  <input
                    id="otherProduct"
                    name="otherProduct"
                    type="text"
                    required
                    value={formState.otherProduct}
                    onChange={handleChange}
                    placeholder="Tell us the specific product, cloud, or IT service you want..."
                  />
                </div>
              )}

              <div className="field">
                <label htmlFor="details">Project Requirements</label>
                <textarea
                  id="details"
                  name="details"
                  rows="4"
                  value={formState.details}
                  onChange={handleChange}
                  placeholder="Tell us about your migration, licensing, cloud server sizing, backup, or cybersecurity goals..."
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  <Send size={16} /> {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>

              {statusMessage && (
                <div className="status-toast" role="status">
                  <span>{statusMessage}</span>
                  {whatsappFallbackUrl && (
                    <div style={{ marginTop: '8px' }}>
                      <a
                        href={whatsappFallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontWeight: 600,
                          textDecoration: 'underline',
                        }}
                      >
                        Open WhatsApp again
                      </a>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
