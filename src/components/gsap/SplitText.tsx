import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface SplitTextProps {
  children: React.ReactNode;
  className?: string;
  type?: 'lines' | 'words' | 'chars';
  tag?: keyof HTMLElementTagNameMap;
  stagger?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  from?: { opacity?: number; y?: number; x?: number; scale?: number; rotation?: number; rotationX?: number };
  to?: { opacity?: number; y?: number; x?: number; scale?: number; rotation?: number; rotationX?: number };
  scrollTrigger?: boolean | Record<string, unknown>;
  onComplete?: () => void;
  'aria-label'?: string;
  style?: React.CSSProperties;
}

export function SplitText({
  children,
  className = '',
  type = 'lines',
  tag = 'div',
  stagger = 0.05,
  duration = 0.8,
  delay = 0,
  ease = 'power3.out',
  from = { opacity: 0, y: 30 },
  to = { opacity: 1, y: 0 },
  scrollTrigger = true,
  onComplete,
  'aria-label': ariaLabel,
  style,
}: SplitTextProps) {
  const elementRef = useRef<HTMLElement>(null);
  const [isSplit, setIsSplit] = useState(false);
  const [splitElements, setSplitElements] = useState<HTMLElement[]>([]);

  useEffect(() => {
    const el = elementRef.current;
    if (!el || isSplit) return;

    const text = el.textContent || '';
    el.innerHTML = '';
    el.style.display = 'inline-block';

    let splitEls: HTMLElement[] = [];

    if (type === 'chars') {
      splitEls = text.split('').map((char) => {
        const span = document.createElement('span');
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        span.textContent = char === ' ' ? '\u00A0' : char;
        el.appendChild(span);
        return span;
      });
    } else if (type === 'words') {
      splitEls = text.split(' ').map((word, i) => {
        const span = document.createElement('span');
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        span.textContent = word;
        el.appendChild(span);
        if (i < text.split(' ').length - 1) {
          const space = document.createTextNode(' ');
          el.appendChild(space);
        }
        return span;
      });
    } else {
      splitEls = text.split('\n').map((line) => {
        const div = document.createElement('div');
        div.style.willChange = 'transform, opacity';
        div.textContent = line;
        el.appendChild(div);
        return div;
      });
    }

    setSplitElements(splitEls);
    setIsSplit(true);
  }, [children, type, isSplit]);

  useGSAP(() => {
    if (!isSplit || splitElements.length === 0) return;

    const ctx = gsap.context(() => {
      const stConfig = scrollTrigger === true
        ? { trigger: elementRef.current, start: 'top 85%', toggleActions: 'play none none reverse' }
        : scrollTrigger || {};

      gsap.fromTo(
        splitElements,
        from,
        {
          ...to,
          duration,
          ease,
          stagger,
          delay,
          onComplete,
          scrollTrigger: stConfig,
        }
      );
    }, elementRef.current!);

    return () => ctx.revert();
  }, { scope: elementRef, dependencies: [isSplit, splitElements] });

  const Tag = tag as React.ElementType;

  return (
    <Tag
      ref={elementRef as React.Ref<HTMLElement>}
      className={className}
      aria-label={ariaLabel}
      role={type === 'lines' ? 'heading' : undefined}
      style={style}
    >
      {children}
    </Tag>
  );
}

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  scrollTrigger?: boolean | Record<string, unknown>;
}

export function TextReveal({
  children,
  className = '',
  stagger = 0.03,
  duration = 0.6,
  delay = 0,
  ease = 'power2.out',
  scrollTrigger = true,
}: TextRevealProps) {
  return (
    <SplitText
      className={className}
      type="chars"
      stagger={stagger}
      duration={duration}
      delay={delay}
      ease={ease}
      from={{ opacity: 0, y: 20, rotationX: -90 }}
      to={{ opacity: 1, y: 0, rotationX: 0 }}
      scrollTrigger={scrollTrigger}
      tag="p"
      style={{ perspective: '400px' }}
    >
      {children}
    </SplitText>
  );
}

interface LineRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  scrollTrigger?: boolean | Record<string, unknown>;
}

export function LineReveal({
  children,
  className = '',
  stagger = 0.1,
  duration = 0.8,
  delay = 0,
  ease = 'power3.out',
  scrollTrigger = true,
}: LineRevealProps) {
  return (
    <SplitText
      className={className}
      type="lines"
      stagger={stagger}
      duration={duration}
      delay={delay}
      ease={ease}
      from={{ opacity: 0, y: 40 }}
      to={{ opacity: 1, y: 0 }}
      scrollTrigger={scrollTrigger}
      tag="div"
    >
      {children}
    </SplitText>
  );
}

interface WordRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  scrollTrigger?: boolean | Record<string, unknown>;
}

export function WordReveal({
  children,
  className = '',
  stagger = 0.08,
  duration = 0.7,
  delay = 0,
  ease = 'power3.out',
  scrollTrigger = true,
}: WordRevealProps) {
  return (
    <SplitText
      className={className}
      type="words"
      stagger={stagger}
      duration={duration}
      delay={delay}
      ease={ease}
      from={{ opacity: 0, y: 30 }}
      to={{ opacity: 1, y: 0 }}
      scrollTrigger={scrollTrigger}
      tag="p"
    >
      {children}
    </SplitText>
  );
}