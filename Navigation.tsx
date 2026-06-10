import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { getLenis } from '../hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { label: 'Intro', target: '#introduction' },
  { label: 'Education', target: '#education' },
  { label: 'Skills', target: '#skills' },
  { label: 'Projects', target: '#projects' },
  { label: 'Certifications', target: '#certifications' },
  { label: 'Internship', target: '#internship' },
  { label: 'Achievements', target: '#achievements' },
  { label: 'Contact', target: '#contact' },
];

export function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActive(`#${section.id}`),
        onEnterBack: () => setActive(`#${section.id}`),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    gsap.to(nav, {
      y: scrolled ? 0 : -100,
      opacity: scrolled ? 1 : 0,
      duration: 0.4,
      ease: 'power3.out',
    });
  }, [scrolled]);

  const handleNav = (target: string) => {
    setMobileOpen(false);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -80 });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 py-4 px-6"
        style={{ opacity: 0, transform: 'translateY(-100px)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="glass-strong rounded-2xl px-6 py-3 flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); handleNav('#'); }}
              className="text-lg font-bold text-frost hover:text-neon transition-colors"
              data-cursor-hover
            >
              A.M.S
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.target}
                  href={item.target}
                  onClick={(e) => { e.preventDefault(); handleNav(item.target); }}
                  className={`px-3 py-2 rounded-lg text-sm transition-all duration-300 ${
                    active === item.target
                      ? 'text-neon bg-neon/10'
                      : 'text-frost-muted hover:text-frost hover:bg-white/5'
                  }`}
                  data-cursor-hover
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-frost"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-cursor-hover
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-void/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.target}
              href={item.target}
              onClick={(e) => { e.preventDefault(); handleNav(item.target); }}
              className={`text-2xl font-bold transition-colors ${
                active === item.target ? 'text-neon' : 'text-frost-muted hover:text-frost'
              }`}
              data-cursor-hover
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
