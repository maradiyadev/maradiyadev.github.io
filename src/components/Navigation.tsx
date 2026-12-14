import { useEffect, useRef, useState } from 'react';
import { AtSign, FileText, LayoutGrid, Menu, User, X } from 'lucide-react';
import { profile, resumeHref } from '../data/portfolio';

const sections = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Projects' },
  { href: resumeHref, label: 'Résumé' },
  { href: '#contact', label: 'Connect' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector('a')?.focus();
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [open]);

  function followSection(href: string) {
    setOpen(false);
    if (href.startsWith('#')) document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <a className="brand" href="#home" aria-label={profile.name + ' home'}>{profile.mark}</a>
        <nav className="desktop-nav" aria-label="Primary">
          {sections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="chat" href="#contact"
            onPointerMove={event => {
              if (event.pointerType !== 'mouse') return;
              const link = event.currentTarget;
              const box = link.getBoundingClientRect();
              link.style.setProperty('--pull-x', (event.clientX - box.left - box.width / 2) * .1 + 'px');
              link.style.setProperty('--pull-y', (event.clientY - box.top - box.height / 2) * .12 + 'px');
            }}
            onPointerLeave={event => {
              event.currentTarget.style.removeProperty('--pull-x');
              event.currentTarget.style.removeProperty('--pull-y');
            }}><span>Let's Chat</span></a>
        </div>
      </header>
      <nav className="dock" aria-label="Shortcuts">
        {open && (
          <div id="quick-links" className="quick-links" role="group" aria-label="Quick links" ref={panel}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== trigger.current) setOpen(false);
            }}>
            {sections.map(({ href, label }) => <a key={href} href={href} onClick={() => followSection(href)}>{label}</a>)}
          </div>
        )}
        <div className="dock-icons">
          <a href="#work" aria-label="Project gallery" title="Project gallery"><LayoutGrid aria-hidden="true" /></a>
          <a href={resumeHref} aria-label="Résumé" title="Résumé"><FileText aria-hidden="true" /></a>
          <a href="#social" aria-label="Social profiles" title="Social profiles"><AtSign aria-hidden="true" /></a>
          <a href="#about" aria-label="About" title="About"><User aria-hidden="true" /></a>
        </div>
        <button className="menu-trigger" type="button" ref={trigger} aria-expanded={open}
          aria-controls={open ? 'quick-links' : undefined} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span>Quick Menu</span>
        </button>
      </nav>
    </>
  );
}
