import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const ease = {
  power1: 'power1.out',
  power2: 'power2.out',
  power3: 'power3.out',
  power4: 'power4.out',
  expo: 'expo.out',
  circ: 'circ.out',
  back: 'back.out(1.5)',
  elastic: 'elastic.out(1, 0.5)',
  smooth: 'power2.inOut',
  sharp: 'power3.inOut',
};

export const defaults = {
  duration: 1,
  ease: ease.power3,
  stagger: 0.1,
};

export function createScrollTrigger(
  element: Element | string,
  animation: gsap.core.Timeline | gsap.TweenVars,
  options?: ScrollTrigger.Vars
) {
  return ScrollTrigger.create({
    trigger: element,
    start: 'top 85%',
    end: 'bottom 15%',
    toggleActions: 'play none none reverse',
    ...options,
    animation: animation as gsap.core.Animation,
  });
}

export function batchScrollTrigger(
  elements: Element[] | string,
  animation: gsap.TweenVars,
  options?: ScrollTrigger.Vars
) {
  return ScrollTrigger.batch(elements, {
    start: 'top 85%',
    end: 'bottom 15%',
    onEnter: (elements: Element[]) => gsap.to(elements, animation),
    onLeave: (elements: Element[]) => gsap.set(elements, { opacity: 1, y: 0 }),
    onEnterBack: (elements: Element[]) => gsap.to(elements, animation),
    onLeaveBack: (elements: Element[]) => gsap.set(elements, { opacity: 0, y: 50 }),
    ...options,
  } as ScrollTrigger.BatchVars);
}

export function parallax(
  element: Element | string,
  speed: number = 0.5,
  options?: ScrollTrigger.Vars
) {
  return ScrollTrigger.create({
    trigger: element,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
    ...options,
    onUpdate: (self) => {
      const progress = self.progress;
      gsap.set(element, { y: progress * speed * 100 });
    },
  });
}

export function pinSection(
  element: Element | string,
  options?: ScrollTrigger.Vars
) {
  return ScrollTrigger.create({
    trigger: element,
    start: 'top top',
    end: '+=300%',
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
    ...options,
  });
}

export function splitTextAnimation(
  element: Element | string,
  options?: {
    type?: 'lines' | 'words' | 'chars';
    stagger?: number;
    delay?: number;
  }
) {
  const { type = 'lines', stagger = 0.05, delay = 0 } = options || {};

  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return null;

  const text = el.textContent || '';
  el.innerHTML = '';

  if (type === 'chars') {
    const chars = text.split('').map((char, i) =>
      `<span class="inline-block will-change-transform" style="transition-delay: ${i * stagger}s">${char === ' ' ? '&nbsp;' : char}</span>`
    ).join('');
    el.innerHTML = chars;
  } else if (type === 'words') {
    const words = text.split(' ').map((word, i) =>
      `<span class="inline-block will-change-transform" style="transition-delay: ${i * stagger}s">${word}</span>`
    ).join(' ');
    el.innerHTML = words;
  } else {
    const lines = text.split('\n').map((line, i) =>
      `<div class="will-change-transform" style="transition-delay: ${i * stagger}s">${line}</div>`
    ).join('');
    el.innerHTML = lines;
  }

  return gsap.from(el.children, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: ease.power3,
    stagger,
    delay,
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
}

export function magneticHover(
  element: Element | string,
  strength: number = 0.3
) {
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  let bounds = el.getBoundingClientRect();

  const updateBounds = () => {
    bounds = el.getBoundingClientRect();
  };

  const onMouseMove = (e: Event) => {
    const me = e as MouseEvent;
    const x = me.clientX - bounds.left - bounds.width / 2;
    const y = me.clientY - bounds.top - bounds.height / 2;

    gsap.to(el, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const onMouseLeave = () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  el.addEventListener('mousemove', onMouseMove);
  el.addEventListener('mouseleave', onMouseLeave);
  window.addEventListener('resize', updateBounds);
  window.addEventListener('scroll', updateBounds);

  return () => {
    el.removeEventListener('mousemove', onMouseMove);
    el.removeEventListener('mouseleave', onMouseLeave);
    window.removeEventListener('resize', updateBounds);
    window.removeEventListener('scroll', updateBounds);
  };
}

export function refreshScrollTrigger() {
  ScrollTrigger.refresh();
}

export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((st) => st.kill());
}