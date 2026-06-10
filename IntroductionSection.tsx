import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const content = contentRef.current;
    const line = lineRef.current;
    if (!section || !heading || !content || !line) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'center center',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(line, { width: '0%' }, { width: '100%', duration: 1, ease: 'power2.out' })
      .fromTo(
        heading.querySelectorAll('.word'),
        { y: 60, opacity: 0, skewY: 3 },
        { y: 0, opacity: 1, skewY: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        content.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
        '-=0.3'
      );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  const headingText = 'The Digital Story';

  return (
    <section
      ref={sectionRef}
      id="introduction"
      className="relative min-h-screen flex flex-col justify-center py-32 z-10"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Section line */}
        <div className="mb-16">
          <div ref={lineRef} className="h-px bg-neon/50" style={{ width: '0%' }} />
        </div>

        {/* Label */}
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="w-4 h-4 text-neon" />
          <span className="text-xs text-neon uppercase tracking-widest">Introduction</span>
        </div>

        {/* Heading */}
        <h2 ref={headingRef} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-16">
          {headingText.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-4">
              {word}
            </span>
          ))}
        </h2>

        {/* Content */}
        <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div className="space-y-6">
            <p className="text-xl md:text-2xl text-frost-dim font-light leading-relaxed">
              A Computer Science student with a passion for transforming complex problems into elegant digital solutions.
            </p>
            <p className="text-lg text-frost-muted leading-relaxed">
              I believe in the intersection of technology and creativity — where code becomes art, and systems become experiences.
            </p>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-frost-muted leading-relaxed">
              My journey in tech has been driven by curiosity. From understanding the foundations of programming to exploring the vast landscapes of cloud computing and cybersecurity, I am constantly building, learning, and evolving.
            </p>
            <p className="text-lg text-frost-muted leading-relaxed">
              Every project is a step towards creating technology that matters — technology that is secure, scalable, and human-centered.
            </p>
          </div>
        </div>

        {/* Stats — strictly from resume */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '1', label: 'Project Built' },
            { value: '4', label: 'Certifications' },
            { value: '1', label: 'Internship' },
            { value: '3', label: 'Achievements' },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-neon mb-2">{stat.value}</div>
              <div className="text-sm text-frost-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
