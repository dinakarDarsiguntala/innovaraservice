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

  // Event 1: Email Integration (direct delivery via FormSubmit, no database)
  const triggerEmailEvent = async () => {
    if (!emailIntegration.enabled) {
      return { configured: false };
    }

    const targetEmail = encodeURIComponent(emailIntegration.receiverEmail);
    const endpoint = `https://formsubmit.co/ajax/${targetEmail}`;
    const selectedProduct = getSelectedProductLabel();
    const subjectParty =
      formState.customerType === 'Company' && formState.company
        ? formState.company
        : formState.fullName;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `${emailIntegration.subjectPrefix} ${selectedProduct} - ${subjectParty}`,
        _template: 'table',
        _captcha: 'false',
        name: formState.fullName,
        customerType: formState.customerType,
        company:
          formState.customerType === 'Company' ? formState.company : 'Individual',
        email: formState.email,
        phone: formState.phone,
        product: selectedProduct,
        teamSize: formState.teamSize,
        details: formState.details || 'N/A',
      }),
    });

    if (!response.ok) {
      throw new Error('Email service request failed');
    }

    return { configured: true };
  };

  // Event 2: WhatsApp Integration (Cloudflare Worker /api/contact -> Meta Cloud API, or fallback webhook)
  const triggerWhatsAppEvent = async () => {
    const cleanNumber = whatsappIntegration.number.replace(/\D/g, '');
    const messageText = buildSummaryText();
    const selectedProduct = getSelectedProductLabel();
    const tasks = [];

    if (whatsappIntegration.apiEndpoint) {
      tasks.push(
        fetch(whatsappIntegration.apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: formState.fullName,
            customerType: formState.customerType,
            company:
              formState.customerType === 'Company'
                ? formState.company
                : 'Individual',
            email: formState.email,
            phone: formState.phone,
            product: selectedProduct,
            teamSize: formState.teamSize,
            details: formState.details || 'N/A',
            message: messageText,
          }),
        }).then(async (response) => {
          if (!response.ok) {
            throw new Error('WhatsApp backend request failed');
          }
          return response.json();
        })
      );
    }

    if (whatsappIntegration.callmebotApiKey && cleanNumber) {
      const callmebotUrl =
        `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(`+${cleanNumber}`)}` +
        `&text=${encodeURIComponent(messageText)}` +
        `&apikey=${encodeURIComponent(whatsappIntegration.callmebotApiKey)}`;

      tasks.push(
        fetch(callmebotUrl, {
          method: 'GET',
          mode: 'no-cors',
        })
      );
    }

    if (whatsappIntegration.webhookUrl) {
      tasks.push(
        fetch(whatsappIntegration.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone: cleanNumber,
            message: messageText,
            ...formState,
          }),
        }).then((response) => {
          if (!response.ok) {
            throw new Error('Webhook request failed');
          }
        })
      );
    }

    if (tasks.length === 0) {
      return { configured: false };
    }

    await Promise.all(tasks);
    return { configured: true };
  };

  // Single Submit handler triggering BOTH Email and WhatsApp events in the background
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    const [emailResult, waResult] = await Promise.allSettled([
      triggerEmailEvent(),
      triggerWhatsAppEvent(),
    ]);

    const emailAttempted = Boolean(emailIntegration.enabled);
    const waAttempted = Boolean(
      whatsappIntegration.apiEndpoint ||
        (whatsappIntegration.callmebotApiKey &&
          whatsappIntegration.number.replace(/\D/g, '')) ||
        whatsappIntegration.webhookUrl
    );

    const emailOk =
      emailResult.status === 'fulfilled' && emailResult.value?.configured;
    const waOk =
      waResult.status === 'fulfilled' && waResult.value?.configured;

    const anyAttemptFailed =
      (emailAttempted && !emailOk) || (waAttempted && !waOk);

    if (!anyAttemptFailed || emailOk || waOk) {
      setStatusMessage(
        'Thank you! We have received your submitted details. Our customer service team will contact you shortly.'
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
    } else {
      setStatusMessage(
        'Unable to submit right now. Please check your internet connection or try again shortly.'
      );
    }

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
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
