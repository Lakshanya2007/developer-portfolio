import { ArrowUpRight, Briefcase, GitBranch, Mail } from 'lucide-react';
import { CONTACT_DATA, SITE_META } from '../../data/portfolioData';
import { Reveal } from '../ui/Reveal';

function ContactRow({ icon: Icon, label, value, href, placeholder }) {
  const content = (
    <>
      <span className="contact-row__icon" aria-hidden="true">
        <Icon size={17} />
      </span>
      <span className="contact-row__text">
        <span className="contact-row__label font-mono">{label}</span>
        <span className="contact-row__value">{value}</span>
      </span>
      {href ? (
        <ArrowUpRight size={16} className="contact-row__arrow" aria-hidden="true" />
      ) : (
        <span className="contact-row__tag font-mono">{placeholder ? 'EDITABLE PLACEHOLDER' : ''}</span>
      )}
    </>
  );

  return href ? (
    <a
      className="contact-row"
      href={href}
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  ) : (
    <div className="contact-row contact-row--placeholder">{content}</div>
  )
}

export function ContactSection() {
  const d = CONTACT_DATA;
  const hasEmail = Boolean(SITE_META.email);
  const hasLinkedin = Boolean(SITE_META.linkedinUrl);

  return (
    <section id="contact" className="section-block contact" aria-labelledby="contact-heading">
      <Reveal className="contact__panel">
        <div className="contact__copy">
          <p className="text-eyebrow contact__eyebrow">
            <span className="contact__dot" aria-hidden="true" />
            {d.eyebrow}
          </p>
          <h2 id="contact-heading" className="contact__heading">
            {d.heading}
          </h2>
          <p className="contact__text">{d.text}</p>
        </div>

        <ul className="contact__links">
          <li>
            <ContactRow
              icon={GitBranch}
              label="GITHUB"
              value={`github.com/${SITE_META.githubHandle}`}
              href={SITE_META.githubUrl}
            />
          </li>
          <li>
            <ContactRow
              icon={Mail}
              label="EMAIL"
              value={hasEmail ? SITE_META.email : SITE_META.emailPlaceholder}
              href={hasEmail ? `mailto:${SITE_META.email}` : undefined}
              placeholder={!hasEmail}
            />
          </li>
          <li>
            <ContactRow
              icon={Briefcase}
              label="LINKEDIN"
              value={hasLinkedin ? SITE_META.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '') : SITE_META.linkedinPlaceholder}
              href={hasLinkedin ? SITE_META.linkedinUrl : undefined}
              placeholder={!hasLinkedin}
            />
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
