import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const nameEl = nameRef.current;
    const taglineEl = taglineRef.current;
    const subtitleEl = subtitleRef.current;
    const scrollIndicator = scrollIndicatorRef.current;
    if (!section || !nameEl || !taglineEl || !subtitleEl || !scrollIndicator) return;

    const tl = gsap.timeline();

    tl.fromTo(nameEl.children,
      { y: 100, opacity: 0, skewY: 5 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.2, ease: 'power3.out', stagger: 0.1 }
    )
    .fromTo(taglineEl.children,
      { y: 60, opacity: 0, skewY: 3 },
      { y: 0, opacity: 1, skewY: 0, duration: 1, ease: 'power3.out', stagger: 0.08 },
      '-=0.6'
    )
    .fromTo(subtitleEl,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(scrollIndicator,
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      '-=0.2'
    );

    // Scroll parallax for name
    gsap.to(nameEl, {
      y: -100,
      opacity: 0.3,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to(taglineEl, {
      y: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center z-10 overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-neon/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-neon/5 blur-[100px] pointer-events-none" />

      <div className="text-center px-6 max-w-5xl mx-auto">
        {/* Name */}
        <div ref={nameRef} className="overflow-hidden mb-6">
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none">
            <span className="gradient-text inline-block">A. Mahammad</span>
          </div>
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mt-2">
            <span className="text-frost inline-block">Saleem</span>
          </div>
        </div>

        {/* Tagline */}
        <div ref={taglineRef} className="overflow-hidden mb-8">
          <div className="text-lg sm:text-xl md:text-2xl font-light text-frost-muted tracking-wide">
            <span className="inline-block">Building</span>{' '}
            <span className="inline-block text-neon">Ideas</span>{' '}
            <span className="inline-block">Into</span>{' '}
            <span className="inline-block text-neon">Digital</span>{' '}
            <span className="inline-block">Experiences</span>
          </div>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} className="flex items-center gap-4 justify-center">
          <div className="w-12 h-px bg-neon/50" />
          <span className="text-sm text-frost-muted uppercase tracking-widest">Computer Science Student</span>
          <div className="w-12 h-px bg-neon/50" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-frost-muted uppercase tracking-widest">Scroll</span>
        <div className="animate-bounce">
          <ChevronDown className="w-5 h-5 text-neon" />
        </div>
      </div>
    </section>
  );
}
