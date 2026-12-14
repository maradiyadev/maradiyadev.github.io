import { ArrowUpRight } from 'lucide-react';
import { Fragment } from 'react';
import { finishTyping } from '../finishTyping';
import { useScrollReveal } from '../useScrollReveal';
import { education, experience, expertise, resumeHref } from '../data/portfolio';

const titleWords = [
  { text: 'I study' },
  { text: 'information and communication technology', tone: 'muted' },
  { text: 'and work on' },
  { text: 'AI, software development, and data systems.', tone: 'accent' },
].flatMap(({ text, tone }) => text.split(' ').map(word => ({ word, tone })));

export function AboutSection() {
  const title = useScrollReveal<HTMLHeadingElement>();
  const lists = useScrollReveal<HTMLDivElement>();
  const portrait = useScrollReveal<HTMLDivElement>();
  return (
    <section id="about" className="section-container about" tabIndex={-1} aria-labelledby="about-title">
      <div>
        <h2 ref={title} id="about-title" className="typing-heading" aria-label={titleWords.map(({ word }) => word).join(' ')} onAnimationEnd={finishTyping}>
          {titleWords.map(({ word, tone }, index) => {
            const start = titleWords.slice(0, index).reduce((length, earlier) => length + earlier.word.length, 0);
            return (
              <Fragment key={index}>
                {index > 0 && ' '}
                <span className={'typing-word ' + (tone ?? '')} aria-hidden="true">
                  {Array.from(word, (letter, letterIndex) => (
                    <span className="typing-letter" key={letterIndex}
                      data-typing-end={index === titleWords.length - 1 && letterIndex === word.length - 1 ? '' : undefined}
                      style={{ animationDelay: `calc(${start + letterIndex} * var(--type-step))` }}>
                      {letter}
                    </span>
                  ))}
                </span>
              </Fragment>
            );
          })}
        </h2>
        <div ref={lists} id="experience" className="about-lists" tabIndex={-1}>
          <div>
            <h3>Technical Skills</h3>
            <ul>{expertise.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>Education &amp; Community Involvement</h3>
            <ul>{[...education, ...experience].map(item => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.detail} · {item.period}</span>
              </li>
            ))}</ul>
          </div>
        </div>
      </div>
      <div ref={portrait} className="portrait">
        <div className="initials" aria-hidden="true">DM</div>
        <div className="profile-caption">
          <a className="portrait-arrow" href={resumeHref} aria-label="View Dev Maradiya's résumé">
            <ArrowUpRight aria-hidden="true" />
          </a>
          <span className="profile-name">Dev Maradiya</span>
          <span className="profile-action">View résumé</span>
        </div>
      </div>
    </section>
  );
}
