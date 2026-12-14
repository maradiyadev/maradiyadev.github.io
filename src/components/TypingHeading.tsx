import { Fragment } from 'react';
import { finishTyping } from '../finishTyping';
import { useScrollReveal } from '../useScrollReveal';

export function TypingHeading({ id, text }: { id: string; text: string }) {
  const heading = useScrollReveal<HTMLHeadingElement>();

  return (
    <h2 ref={heading} id={id} className="typing-heading" aria-label={text} onAnimationEnd={finishTyping}>
      {Array.from(text.matchAll(/\S+/g), ({ 0: word, index }, wordIndex) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span className="typing-word" aria-hidden="true">
            {Array.from(word, (letter, letterIndex) => (
              <span className="typing-letter" key={letterIndex}
                data-typing-end={index + letterIndex === text.length - 1 ? '' : undefined}
                style={{ animationDelay: `calc(${index - wordIndex + letterIndex} * var(--type-step))` }}>
                {letter}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h2>
  );
}
