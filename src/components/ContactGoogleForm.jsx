import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  FileSpreadsheet,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { products } from '../data/products';

export default function ContactGoogleForm({ preselectedProduct }) {
  const { googleForm, emailIntegration, whatsappIntegration } = siteConfig;
  const [activeTab, setActiveTab] = useState(
    googleForm.isConfigured ? 'embedded' : 'inquiry'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [formState, setFormState] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    product: preselectedProduct || 'Google Workspace',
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
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const buildSummaryText = () =>
    [
      `*New Inquiry — ${siteConfig.companyName}*`,
      `Name: ${formState.fullName}`,
      `Company: ${formState.company}`,
      `Work Email: ${formState.email}`,
      `Phone: ${formState.phone}`,
      `Product: ${formState.product}`,
      `Users / Workload: ${formState.teamSize}`,
      `Requirements: ${formState.details || 'N/A'}`,
    ].join('\n');

  // Event 1: Email Integration (direct delivery via FormSubmit, no database)
  const triggerEmailEvent = async () => {
    const targetEmail = encodeURIComponent(emailIntegration.receiverEmail);
    const endpoint = `https://formsubmit.co/ajax/${targetEmail}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `${emailIntegration.subjectPrefix} ${formState.product} - ${formState.company}`,
        _template: 'table',
        _captcha: 'false',
        name: formState.fullName,
        company: formState.company,
        email: formState.email,
        phone: formState.phone,
        product: formState.product,
        teamSize: formState.teamSize,
        details: formState.details || 'N/A',
      }),
    });

    if (!response.ok) {
      throw new Error('Email service request failed');
    }
  };

  // Event 2: WhatsApp Integration (background API/webhook — NO redirect to WhatsApp page)
  const triggerWhatsAppEvent = async () => {
    const cleanNumber = whatsappIntegration.number.replace(/\D/g, '');
    const messageText = buildSummaryText();
    const tasks = [];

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

    const emailOk = emailResult.status === 'fulfilled';
    const waConfigured =
      waResult.status === 'fulfilled' && waResult.value?.configured;

    if (emailOk || waConfigured) {
      setStatusMessage(
        'Thank you! Your inquiry has been submitted successfully. Our team will connect with you shortly.'
      );
      setFormState({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        product: preselectedProduct || 'Google Workspace',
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
            Informational website with zero database—submit your details once
            and it triggers both direct Email and WhatsApp delivery.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="contact-info-card">
            <div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
                Direct Enterprise Desk
              </h3>
              <p>
                Every inquiry routes to your configured Email ID and WhatsApp
                number without maintaining any database.
              </p>
            </div>

            <div className="contact-detail-list">
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <strong>Email Integration</strong>
                  <span>{emailIntegration.receiverEmail}</span>
                </div>
              </div>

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
                  <MapPin size={18} />
                </div>
                <div>
                  <strong>Office Presence</strong>
                  <span>{siteConfig.address}</span>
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
            <div className="form-mode-tabs">
              <button
                type="button"
                className={`filter-tab ${
                  activeTab === 'inquiry' ? 'active' : ''
                }`}
                onClick={() => setActiveTab('inquiry')}
              >
                <Send
                  size={15}
                  style={{ verticalAlign: 'text-bottom', marginRight: '6px' }}
                />
                Contact Inquiry Form
              </button>
              <button
                type="button"
                className={`filter-tab ${
                  activeTab === 'embedded' ? 'active' : ''
                }`}
                onClick={() => setActiveTab('embedded')}
              >
                <FileSpreadsheet
                  size={15}
                  style={{ verticalAlign: 'text-bottom', marginRight: '6px' }}
                />
                Google Form Embed
              </button>
            </div>

            {activeTab === 'embedded' ? (
              googleForm.isConfigured ? (
                <div>
                  <iframe
                    title="Innovara Service Google Form"
                    src={googleForm.embedUrl}
                    className="google-form-frame"
                    frameBorder="0"
                    marginHeight="0"
                    marginWidth="0"
                  >
                    Loading Google Form…
                  </iframe>
                </div>
              ) : (
                <div>
                  <div className="setup-banner">
                    <strong>Google Form Embed Ready:</strong> Paste your Google
                    Form <code>?embedded=true</code> URL into{' '}
                    <code>src/config/siteConfig.js</code> and set{' '}
                    <code>isConfigured: true</code>. To receive Email + WhatsApp
                    alerts from Google Form responses, use{' '}
                    <code>automation/google-form-notify.gs</code>.
                  </div>

                  <div
                    style={{
                      border: '2px dashed var(--slate-200)',
                      borderRadius: '14px',
                      padding: '32px 24px',
                      textAlign: 'center',
                      background: 'var(--surface)',
                    }}
                  >
                    <FileSpreadsheet
                      size={40}
                      color="#2563eb"
                      style={{ marginBottom: '12px' }}
                    />
                    <h3 style={{ marginBottom: '8px' }}>
                      Google Form Embed Area
                    </h3>
                    <p
                      style={{
                        color: 'var(--slate-600)',
                        fontSize: '0.92rem',
                        maxWidth: '470px',
                        margin: '0 auto 18px',
                      }}
                    >
                      Once your Google Form link is added in{' '}
                      <code>src/config/siteConfig.js</code>, your Google Form
                      renders directly inside this frame.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setActiveTab('inquiry')}
                    >
                      Switch to Contact Inquiry Form
                    </button>
                  </div>
                </div>
              )
            ) : (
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
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="email">Work Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
