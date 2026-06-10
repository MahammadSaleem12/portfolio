import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Layers, Clock, Users, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiencePoints = [
  {
    icon: Layers,
    title: 'Hands-on Development',
    description: 'Worked on real-world projects at Tescom Electronics Services, applying technical knowledge to practical electronics and software development.',
  },
  {
    icon: Clock,
    title: 'Industrial Training',
    description: 'Completed industrial training with hands-on experience in professional electronics service and development workflows.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Collaborated with the team at Tescom Electronics Services, learning effective communication and professional workflows.',
  },
  {
    icon: Globe,
    title: 'Industry Exposure',
    description: 'Gained exposure to industry-standard tools and practices in electronics services and professional development.',
  },
];

export function InternshipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const content = contentRef.current;
    const cards = cardsRef.current;
    if (!section || !heading || !content || !cards) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(heading, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
    tl.fromTo(content.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.5');

    const cardEls = cards.querySelectorAll('.exp-card');
    tl.fromTo(cardEls, { y: 60, opacity: 0, rotateY: -10 }, { y: 0, opacity: 1, rotateY: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, '-=0.5');

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section ref={sectionRef} id="internship" className="relative min-h-screen py-32 z-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headingRef} className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-4 h-4 text-neon" />
            <span className="text-xs text-neon uppercase tracking-widest">Internship</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Professional Experience
          </h2>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div ref={contentRef} className="space-y-6">
            <p className="text-xl text-frost-dim font-light leading-relaxed">
              My internship at Tescom Electronics Services was a bridge between academic learning and industry practice.
            </p>
            <p className="text-lg text-frost-muted leading-relaxed">
              During my internship and industrial training, I gained hands-on experience working on real-world electronics and software projects in a professional environment.
            </p>
            <p className="text-lg text-frost-muted leading-relaxed">
              I learned to work with professional workflows, collaborate with experienced team members, and deliver quality output under real-world constraints.
            </p>
          </div>

          {/* Timeline visualization */}
          <div className="relative">
            <div className="glass rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-neon" />
                  <div>
                    <div className="text-sm font-bold text-frost">Tescom Electronics Services</div>
                    <div className="text-xs text-frost-muted">Internship & Industrial Training</div>
                  </div>
                </div>
                <div className="ml-1.5 border-l-2 border-neon/30 pl-6 space-y-4">
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-neon/50" />
                    <div className="text-sm text-frost-dim">Onboarding & Environment Setup</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-neon/50" />
                    <div className="text-sm text-frost-dim">Feature Development</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-neon/50" />
                    <div className="text-sm text-frost-dim">Testing & Debugging</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-neon" />
                    <div className="text-sm text-frost-dim">Project Delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience cards */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiencePoints.map((point, i) => {
            const Icon = point.icon;
            return (
              <div key={i} className="exp-card glass rounded-2xl p-6 float-card">
                <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-neon" />
                </div>
                <h3 className="text-lg font-bold text-frost mb-2">{point.title}</h3>
                <p className="text-sm text-frost-muted leading-relaxed">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
