import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MailIcon } from './Icons';

function resolveRecipient(): string {
  return atob('bWFyY3Zlcmdlc3NhbnRpYWdvQGdtYWlsLmNvbQ==');
}

export function ContactSection() {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [topic, setTopic] = useState('Agency Deployment');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleDirectEmail = () => {
    window.location.href = `mailto:${resolveRecipient()}?subject=${encodeURIComponent(
      t('home.contact.emailSubjectDefault', { lng: 'en' }),
    )}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedOrg = org.trim();
    const trimmedTopic = topic.trim() || 'General Inquiry';
    const trimmedMessage = message.trim();

    const subject = `[FireForm] ${trimmedTopic}${trimmedName ? ` — ${trimmedName}` : ''}`;
    const lines = [
      trimmedName ? t('home.contact.emailLineName', { name: trimmedName, lng: 'en' }) : null,
      trimmedOrg ? t('home.contact.emailLineOrg', { org: trimmedOrg, lng: 'en' }) : null,
      t('home.contact.emailLineTopic', { topic: trimmedTopic, lng: 'en' }),
      '',
      trimmedMessage,
    ].filter((line): line is string => line !== null);

    window.location.href = `mailto:${resolveRecipient()}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
    setStatus(t('home.contact.statusOpened'));
  };

  return (
    <section id="contact">
      <div className="wrap contact-grid">
        <div>
          <span className="over">{t('home.contact.over')}</span>
          <h2>{t('home.contact.heading')}</h2>
          <p
            style={{
              color: 'var(--muted)',
              lineHeight: 1.65,
              margin: '10px 0 20px',
              maxWidth: '46ch',
            }}
          >
            {t('home.contact.description')}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" id="contact-direct" className="btn gold" onClick={handleDirectEmail}>
              <MailIcon />
              {t('home.contact.ctaDirect')}
            </button>
            <Link className="btn" to="/about/">
              {t('home.contact.ctaAbout')}
            </Link>
          </div>
        </div>
        <div className="contact-card">
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-row">
              <div className="contact-field">
                <label htmlFor="contact-name">{t('home.contact.nameLabel')}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder={t('home.contact.namePlaceholder')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-org">{t('home.contact.orgLabel')}</label>
                <input
                  id="contact-org"
                  name="org"
                  type="text"
                  placeholder={t('home.contact.orgPlaceholder')}
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                />
              </div>
            </div>
            <div className="contact-field">
              <label htmlFor="contact-topic">{t('home.contact.topicLabel')}</label>
              <select
                id="contact-topic"
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option value="Agency Deployment">{t('home.contact.topics.deployment')}</option>
                <option value="General Inquiry">{t('home.contact.topics.general')}</option>
                <option value="Press & Media">{t('home.contact.topics.press')}</option>
                <option value="Contributor / GSoC">{t('home.contact.topics.contributor')}</option>
                <option value="Security & Privacy">{t('home.contact.topics.security')}</option>
              </select>
            </div>
            <div className="contact-field">
              <label htmlFor="contact-message">{t('home.contact.messageLabel')}</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder={t('home.contact.messagePlaceholder')}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <div className="contact-actions">
              <button type="submit" className="smallbtn primary">
                {t('home.contact.submit')}
              </button>
              <span id="contact-status" className="contact-status" aria-live="polite">
                {status}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
