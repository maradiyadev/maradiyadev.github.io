import { AudioLines, Database } from 'lucide-react';
import { profile } from '../data/portfolio';
import { finishTyping } from '../finishTyping';
import { useScrollReveal } from '../useScrollReveal';

export function HeroSection() {
  const title = useScrollReveal<HTMLHeadingElement>();
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true"><div className="hero-orbit" /></div>
      <div className="hero-copy">
        <h1 ref={title} id="hero-title" aria-label={profile.name} onAnimationEnd={finishTyping}>
          {Array.from(profile.name.matchAll(/\S+/g), ({ 0: word, index }, wordIndex) => (
            <span key={index} aria-hidden="true">
              {index > 0 && ' '}
              <span className="hero-word">
                {Array.from(word, (letter, letterIndex) => (
                  <span className="hero-letter" key={letterIndex}
                    data-typing-end={index + letterIndex === profile.name.length - 1 ? '' : undefined}
                    style={{ animationDelay: `calc(${index - wordIndex + letterIndex} * var(--type-step))` }}>
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </h1>
        <p>{profile.role}</p>
      </div>
      <div className="hero-meta">
        <div className="specialty">
          <span className="tool-icons" aria-hidden="true">
            <span><AudioLines size={17} /></span><span><Database size={17} /></span>
          </span>
          <p>AI, LLMs &amp; Browser Extensions<br />Big Data &amp; Database Systems</p>
        </div>
        <a className="hero-email" href={'mailto:' + profile.email}>{profile.email}</a>
      </div>
    </section>
  );
}
