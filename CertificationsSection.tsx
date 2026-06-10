import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    name: 'NPTEL: Product Engineering and Design Thinking',
    issuer: 'NPTEL',
    description: 'Comprehensive course on product engineering principles and design thinking methodology.',
  },
  {
    name: 'Internship and Industrial Training Certificate',
    issuer: 'Tescom Electronics Services',
    description: 'Professional internship and industrial training certificate from Tescom Electronics Services.',
  },
  {
    name: 'Unity 3D Workshop Certificate',
    issuer: 'Workshop',
    description: 'Certificate of participation in Unity 3D Workshop covering game development fundamentals.',
  },
  {
    name: 'MERN Stack Workshop-cum-Hackathon Participation',
    issuer: 'Hackathon',
    description: 'Participation certificate for MERN Stack Workshop-cum-Hackathon event.',
  },
];

export function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;
    if (!section || !heading || !cards) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(heading, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });

    const cardEls = cards.querySelectorAll('.cert-card');
    tl.fromTo(
      cardEls,
      { y: 60, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      '-=0.5'
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section ref={sectionRef} id="certifications" className="relative py-32 z-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headingRef} className="mb-20 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Award className="w-4 h-4 text-neon" />
            <span className="text-xs text-neon uppercase tracking-widest">Certifications</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Collectible Artifacts
          </h2>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className="cert-card glass rounded-2xl p-6 float-card relative overflow-hidden"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Shine effect */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-neon/5 to-transparent -translate-x-full transition-transform duration-700"
                style={{ transform: hovered === i ? 'translateX(100%)' : 'translateX(-100%)' }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-neon" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-frost-muted" />
                </div>

                <h3 className="text-lg font-bold text-frost mb-2">{cert.name}</h3>
                <p className="text-xs text-neon font-mono mb-3">{cert.issuer}</p>
                <p className="text-sm text-frost-muted">{cert.description}</p>

                {/* Bottom line animation */}
                <div className="mt-4 h-px bg-neon/20 relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-neon transition-all duration-500"
                    style={{ width: hovered === i ? '100%' : '0%' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
