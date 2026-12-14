import { useScrollReveal } from '../useScrollReveal';
import { profile, socials } from '../data/portfolio';
import { TypingHeading } from './TypingHeading';

export function ContactFooter() {
  const section = useScrollReveal<HTMLElement>();
  return (
    <footer ref={section} className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="section-container">
        <div className="contact-intro">
          <p className="eyebrow">Ready to start a project?</p>
          <TypingHeading id="contact-title" text="HIRE ME" />
          <a className="contact-email" href={'mailto:' + profile.email}>{profile.email}</a>
        </div>
        <div className="footer-meta">
          <ul className="socials" id="social">
            {socials.map(({ name, href }) => <li key={name}><a href={href}>{name}</a></li>)}
          </ul>
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  );
}
