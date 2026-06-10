import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Send, Github, Linkedin, Twitter, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const form = formRef.current;
    if (!section || !heading || !form) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(heading, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
    tl.fromTo(form.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.5');

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setName('');
        setEmail('');
        setMessage('');
      }, 3000);
    }
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Mail, label: 'Email', href: 'mailto:saleem@example.com' },
  ];

  return (
    <section ref={sectionRef} id="contact" className="relative min-h-screen py-32 z-10">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div ref={headingRef} className="mb-20 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Mail className="w-4 h-4 text-neon" />
            <span className="text-xs text-neon uppercase tracking-widest">Contact</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Initiate Connection
          </h2>
          <p className="text-lg text-frost-muted max-w-xl mx-auto">
            Have an idea, opportunity, or just want to say hello? Let us build something together.
          </p>
        </div>

        {/* Form */}
        <div ref={formRef} className="glass rounded-3xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name */}
            <div className="relative">
              <label className="text-xs text-neon uppercase tracking-widest mb-2 block">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-4 text-frost placeholder-frost-muted focus:outline-none focus:border-neon/50 transition-all duration-300"
                placeholder="Enter your name"
                required
              />
              <div
                className="absolute bottom-0 left-0 h-0.5 bg-neon transition-all duration-500"
                style={{ width: focused === 'name' ? '100%' : '0%' }}
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label className="text-xs text-neon uppercase tracking-widest mb-2 block">Your Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-4 text-frost placeholder-frost-muted focus:outline-none focus:border-neon/50 transition-all duration-300"
                placeholder="Enter your email"
                required
              />
              <div
                className="absolute bottom-0 left-0 h-0.5 bg-neon transition-all duration-500"
                style={{ width: focused === 'email' ? '100%' : '0%' }}
              />
            </div>

            {/* Message */}
            <div className="relative">
              <label className="text-xs text-neon uppercase tracking-widest mb-2 block">Your Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-4 text-frost placeholder-frost-muted focus:outline-none focus:border-neon/50 transition-all duration-300 resize-none"
                rows={5}
                placeholder="What is on your mind?"
                required
              />
              <div
                className="absolute bottom-0 left-0 h-0.5 bg-neon transition-all duration-500"
                style={{ width: focused === 'message' ? '100%' : '0%' }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={sent}
              className="w-full py-4 rounded-xl bg-neon text-void font-bold tracking-wide flex items-center justify-center gap-3 transition-all duration-300 hover:bg-neon-glow hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] disabled:opacity-70"
              data-cursor-hover
            >
              {sent ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Message Sent</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>

          {/* Social links */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="text-xs text-frost-muted uppercase tracking-widest text-center mb-6">Or connect via</div>
            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <a
                    key={i}
                    href={link.href}
                    className="w-12 h-12 rounded-xl bg-surface/50 border border-white/10 flex items-center justify-center text-frost-muted hover:text-neon hover:border-neon/50 transition-all duration-300"
                    data-cursor-hover
                    title={link.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 text-center">
          <p className="text-sm text-frost-muted">
            A. Mahammad Saleem — Computer Science Student
          </p>
          <p className="text-xs text-frost-muted/50 mt-2">
            Built with passion and purpose
          </p>
        </div>
      </div>
    </section>
  );
}
