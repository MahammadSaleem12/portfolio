import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.08,
        ease: 'power2.out',
      });
      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: 'power3.out',
      });
      gsap.to(glow, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power3.out',
      });
    };

    const onMouseEnter = () => {
      gsap.to(dot, { opacity: 1, scale: 1, duration: 0.3 });
      gsap.to(ring, { opacity: 0.5, scale: 1, duration: 0.3 });
    };

    const onMouseLeave = () => {
      gsap.to(dot, { opacity: 0, scale: 0, duration: 0.3 });
      gsap.to(ring, { opacity: 0, scale: 0, duration: 0.3 });
    };

    const onHover = () => {
      gsap.to(ring, { scale: 2.5, opacity: 0.8, borderColor: 'rgba(0,212,255,0.6)', duration: 0.3 });
      gsap.to(glow, { opacity: 0.4, scale: 2, duration: 0.3 });
    };

    const onUnhover = () => {
      gsap.to(ring, { scale: 1, opacity: 0.5, borderColor: 'rgba(255,255,255,0.3)', duration: 0.3 });
      gsap.to(glow, { opacity: 0, scale: 1, duration: 0.3 });
    };

    const handleHoverElements = () => {
      const hoverEls = document.querySelectorAll('a, button, [data-cursor-hover]');
      hoverEls.forEach((el) => {
        el.addEventListener('mouseenter', onHover);
        el.addEventListener('mouseleave', onUnhover);
      });
      return hoverEls;
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    const hoverEls = handleHoverElements();
    const observer = new MutationObserver(() => {
      handleHoverElements();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', onHover);
        el.removeEventListener('mouseleave', onUnhover);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-neon pointer-events-none z-[10000]"
        style={{ transform: 'translate(-50%, -50%)', opacity: 0 }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/30 pointer-events-none z-[10000]"
        style={{ transform: 'translate(-50%, -50%)', opacity: 0 }}
      />
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-20 h-20 rounded-full bg-neon/20 pointer-events-none z-[10000]"
        style={{ transform: 'translate(-50%, -50%)', opacity: 0, filter: 'blur(20px)' }}
      />
    </>
  );
}
