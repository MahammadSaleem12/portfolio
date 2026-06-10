import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, School, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const educationData = [
  {
    institution: 'Bachelor of Computer Science',
    school: 'University/College',
    year: 'Present',
    description: 'Pursuing a comprehensive degree in Computer Science with a focus on software engineering, cloud computing, and cybersecurity fundamentals.',
    icon: GraduationCap,
  },
  {
    institution: 'Higher Secondary Education',
    school: 'High School',
    year: 'Completed',
    description: 'Built a strong foundation in mathematics, physics, and computer fundamentals that shaped my analytical thinking approach.',
    icon: School,
  },
];

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const timeline = timelineRef.current;
    if (!section || !heading || !timeline) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      heading,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    const cards = timeline.querySelectorAll('.timeline-card');
    cards.forEach((card, i) => {
      tl.fromTo(
        card,
        { x: i % 2 === 0 ? -80 : 80, opacity: 0, rotateY: i % 2 === 0 ? 15 : -15 },
        { x: 0, opacity: 1, rotateY: 0, duration: 1, ease: 'power3.out' },
        `-=${i === 0 ? 0.3 : 0.5}`
      );
    });

    // Animate timeline line
    const line = timeline.querySelector('.timeline-line');
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 60%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section || t.trigger === timeline) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative min-h-screen py-32 z-10"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headingRef} className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-4 h-4 text-neon" />
            <span className="text-xs text-neon uppercase tracking-widest">Education</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            Academic Journey
          </h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical line */}
          <div className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-neon/30 hidden md:block" />
          <div className="timeline-line absolute left-4 top-0 bottom-0 w-px bg-neon/30 md:hidden" />

          <div className="space-y-16 md:space-y-24">
            {educationData.map((edu, i) => {
              const Icon = edu.icon;
              return (
                <div
                  key={i}
                  className={`timeline-card relative flex flex-col md:flex-row items-start gap-8 md:gap-12 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 -translate-x-1/2 bg-neon rounded-full shadow-[0_0_10px_rgba(0,212,255,0.5)] z-10" />

                  {/* Content card */}
                  <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <div className="glass rounded-2xl p-8 float-card">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-neon" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-frost mb-1">{edu.institution}</h3>
                          <div className="flex items-center gap-2 text-sm text-frost-muted">
                            <Calendar className="w-3 h-3" />
                            <span>{edu.year}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-frost-muted leading-relaxed">{edu.description}</p>
                    </div>
                  </div>

                  {/* Empty space for the other side */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
