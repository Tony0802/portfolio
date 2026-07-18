import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 navbar-blur ${
        scrolled ? 'bg-[#060d1f]/90 border-b border-[rgba(56,189,248,0.1)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#38bdf8]/10 border border-[#38bdf8]/30 flex items-center justify-center group-hover:bg-[#38bdf8]/20 transition-colors">
            <Code2 size={16} className="text-[#38bdf8]" />
          </div>
          <span className="font-display text-sm font-bold text-white tracking-wide">TONY ANDREWS</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={`px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
                active === href
                  ? 'text-[#38bdf8] bg-[#38bdf8]/10'
                  : 'text-[#8899bb] hover:text-white hover:bg-white/5'
              }`}
            >
              {label}
            </a>
          ))}
          <a
            href="/TonyAndrews-SoftwareEngineer.pdf"
            download
            className="ml-4 px-4 py-2 text-sm font-semibold rounded-lg bg-[#38bdf8] text-[#060d1f] hover:bg-[#7dd3fc] transition-colors"
          >
            Resume
          </a>
        </nav>

        <button
          className="md:hidden text-[#8899bb] hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0c1630]/95 navbar-blur border-t border-[rgba(56,189,248,0.1)] px-6 py-4 flex flex-col gap-2">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm text-[#8899bb] hover:text-[#38bdf8] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="/TonyAndrews-SoftwareEngineer.pdf"
            download
            className="mt-2 py-2 text-sm font-semibold text-center rounded-lg bg-[#38bdf8] text-[#060d1f]"
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
