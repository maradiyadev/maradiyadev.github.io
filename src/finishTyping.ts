import type { AnimationEvent } from 'react';

export function finishTyping(event: AnimationEvent<HTMLHeadingElement>) {
  if (event.animationName !== 'type-in' || !(event.target instanceof HTMLElement)) return;
  if (event.target.hasAttribute('data-typing-end')) event.currentTarget.dataset.typingDone = '';
}
