import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Projector, ArrowUpRight, X, Fingerprint } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'RFID Student Attendance System',
    description: 'Student attendance tracking using RFID tags.',
    details: [
      'RFID card reader integration for student identification',
      'Real-time attendance logging with database synchronization',
      'Automated reporting with absentee alerts',
      'Secure authentication with role-based access control',
      'Cloud dashboard for administrators and faculty',
    ],
    tech: ['Python', 'MySQL'],
    icon: Fingerprint,
    color: '#00d4ff',
  },
];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const grid = gridRef.current;
    if (!section || !heading || !grid) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(heading, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });

    const cards = grid.querySelectorAll('.project-card');
    tl.fromTo(
      cards,
      { y: 80, opacity: 0, rotateX: 15 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.15, ease: 'power3.out' },
      '-=0.5'
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative py-32 z-10">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div ref={headingRef} className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <Projector className="w-4 h-4 text-neon" />
            <span className="text-xs text-neon uppercase tracking-widest">Projects</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Digital Creations
          </h2>
        </div>

        {/* Projects Grid */}
        <div ref={gridRef} className="grid grid-cols-1 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            const isExpanded = expanded === i;
            return (
              <div
                key={i}
                className="project-card glass rounded-2xl p-8 float-card relative overflow-hidden cursor-pointer"
                onClick={() => setExpanded(isExpanded ? null : i)}
                data-cursor-hover
              >
                {/* Background glow */}
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-neon/5 blur-[60px] transition-opacity duration-500"
                  style={{ opacity: isExpanded ? 1 : 0.5 }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-neon/10 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-neon" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-neon/10 flex items-center justify-center transition-transform duration-300">
                      {isExpanded ? (
                        <X className="w-4 h-4 text-neon" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-neon" />
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-frost mb-3">{project.title}</h3>
                  <p className="text-frost-muted text-sm leading-relaxed mb-6">{project.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, j) => (
                      <span
                        key={j}
                        className="px-3 py-1 rounded-full text-xs bg-neon/10 text-neon border border-neon/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Expanded details */}
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={{
                      maxHeight: isExpanded ? '400px' : '0px',
                      opacity: isExpanded ? 1 : 0,
                    }}
                  >
                    <div className="pt-6 border-t border-white/10">
                      <span className="text-xs text-neon uppercase tracking-widest mb-4 block">System Workflow</span>
                      <ul className="space-y-3">
                        {project.details.map((detail, j) => (
                          <li key={j} className="flex items-start gap-3 text-sm text-frost-dim">
                            <span className="w-1.5 h-1.5 rounded-full bg-neon mt-2 flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
