import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy, Star, Gamepad2, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: Star,
    title: 'Unity 3D Workshop',
    description: 'Participated in Unity 3D Workshop, gaining hands-on experience with game development fundamentals.',
  },
  {
    icon: Gamepad2,
    title: 'Game Development',
    description: 'Developed a small game similar to Subway Surfers, applying game design and programming skills.',
  },
  {
    icon: Code,
    title: 'MERN Stack Hackathon',
    description: 'Participated in MERN Stack Workshop-cum-Hackathon, building full-stack web applications.',
  },
];

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const text = textRef.current;
    const cards = cardsRef.current;
    if (!section || !heading || !text || !cards) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(heading, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });

    // Kinetic typography for text
    const words = text.querySelectorAll('.kinetic-word');
    tl.fromTo(words, { y: 30, opacity: 0, rotateX: 20 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }, '-=0.5');

    const cardEls = cards.querySelectorAll('.achievement-card');
    tl.fromTo(cardEls, { y: 60, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.3');

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  const kineticText = 'Every achievement is a milestone in the journey of growth. Each challenge overcome builds resilience and deepens understanding.';

  return (
    <section ref={sectionRef} id="achievements" className="relative min-h-screen py-32 z-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headingRef} className="mb-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Trophy className="w-4 h-4 text-neon" />
            <span className="text-xs text-neon uppercase tracking-widest">Achievements</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Milestones
          </h2>
        </div>

        {/* Kinetic typography */}
        <div ref={textRef} className="mb-20 max-w-4xl mx-auto text-center">
          <p className="text-xl md:text-2xl text-frost-dim font-light leading-relaxed">
            {kineticText.split(' ').map((word, i) => (
              <span key={i} className="kinetic-word inline-block mr-2">
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Achievement cards */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, i) => {
            const Icon = achievement.icon;
            return (
              <div key={i} className="achievement-card glass rounded-2xl p-6 text-center float-card">
                <div className="w-16 h-16 rounded-full bg-neon/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-neon" />
                </div>
                <h3 className="text-lg font-bold text-frost mb-3">{achievement.title}</h3>
                <p className="text-sm text-frost-muted leading-relaxed">{achievement.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
