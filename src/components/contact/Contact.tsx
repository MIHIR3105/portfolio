import type { CSSProperties, ReactNode } from 'react';
import { profile } from '../../data/profile';
import { techLogos } from '../../data/techLogos.generated';
import { Reveal } from '../ui/Reveal';
import { ArrowUpRight, Download, Mail, Phone } from '../ui/icons';
import { ContactForm } from './ContactForm';
import './contact.css';

function BrandIcon({ id }: { id: 'github' | 'linkedin' }) {
  const l = techLogos[id];
  return (
    <svg width="20" height="20" viewBox={l.viewBox} aria-hidden="true" focusable="false">
      {l.paths.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

/**
 * Closing section: contact links on the left, the working contact form on the right, over an
 * animated background (slow gradient mesh, dot grid and rings rippling from the corner).
 * Email and phone only appear when they are configured (see README, "Configure").
 */
export function Contact() {
  const rows = [
    profile.email && { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={20} aria-hidden="true" /> },
    { label: 'LinkedIn', value: 'mihirpanchal3105', href: profile.linkedin, icon: <BrandIcon id="linkedin" />, external: true },
    { label: 'GitHub', value: 'MIHIR3105', href: profile.github, icon: <BrandIcon id="github" />, external: true },
    profile.phone && { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^\d+]/g, '')}`, icon: <Phone size={20} aria-hidden="true" /> },
    { label: 'Resume', value: 'Download PDF', href: profile.resume, icon: <Download size={20} aria-hidden="true" />, download: true },
  ].filter(Boolean) as {
    label: string;
    value: string;
    href: string;
    icon: ReactNode;
    external?: boolean;
    download?: boolean;
  }[];

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__bg" aria-hidden="true">
        <span className="contact__glow contact__glow--a" />
        <span className="contact__glow contact__glow--b" />
        <span className="contact__dots" />
        <span className="contact__ping" style={{ '--n': 0 } as CSSProperties} />
        <span className="contact__ping" style={{ '--n': 1 } as CSSProperties} />
        <span className="contact__ping" style={{ '--n': 2 } as CSSProperties} />
        <span className="contact__ping" style={{ '--n': 3 } as CSSProperties} />
      </div>
      <div className="wrap">
        <Reveal className="eyebrow">05 — Contact</Reveal>
        <Reveal as="h2" id="contact-title" className="contact__title">
          Let’s build something <em>meaningful.</em>
        </Reveal>
        <Reveal as="p" className="contact__lead" delay={100}>
          Open to collaborations, interesting engineering problems and conversations about backend and AI systems. Send a note and it lands straight in my inbox.
        </Reveal>

        <div className="contact__grid">
          <Reveal as="ul" className="contact__links" delay={120}>
            {rows.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(r.download ? { download: true } : {})}
                >
                  <span className="contact__icon">{r.icon}</span>
                  <span className="contact__text">
                    <span className="mono">{r.label}</span>
                    <span className="contact__value">{r.value}</span>
                  </span>
                  <ArrowUpRight className="contact__arrow" size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </Reveal>

          <Reveal className="contact__form" delay={200}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
