import { useEffect, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'scale(1)';
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center dot-bg overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#38bdf8]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#818cf8]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center w-full">
        {/* Text */}
        <div className="order-2 md:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20 text-[#38bdf8] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
            <span className="text-white">Tony</span>
            <br />
            <span className="gradient-text">Andrews S</span>
          </h1>

          <p className="text-xl md:text-2xl font-medium text-[#8899bb] mb-2">
            Software Engineer
          </p>
          <p className="text-sm text-[#38bdf8] font-semibold mb-6 tracking-wide">
            Java · Spring Boot · Microservices · ReactJS
          </p>

          <p className="text-[#8899bb] leading-relaxed max-w-md mb-10">
            Full-stack developer passionate about building scalable backend systems and responsive web applications. Experienced in designing RESTful APIs, event-driven microservices, and real-time features.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-[#38bdf8] text-[#060d1f] font-bold text-sm hover:bg-[#7dd3fc] transition-all duration-200 hover:shadow-lg hover:shadow-[#38bdf8]/20"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl border border-[#38bdf8]/30 text-[#38bdf8] font-semibold text-sm hover:bg-[#38bdf8]/10 transition-all duration-200"
            >
              View Projects
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:tonyandrews0802@gmail.com"
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#8899bb] hover:text-[#38bdf8] hover:border-[#38bdf8]/30 hover:bg-[#38bdf8]/10 transition-all"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://linkedin.com/in/tonyandrews8222"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#8899bb] hover:text-[#38bdf8] hover:border-[#38bdf8]/30 hover:bg-[#38bdf8]/10 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="tel:+919952979159"
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#8899bb] hover:text-[#38bdf8] hover:border-[#38bdf8]/30 hover:bg-[#38bdf8]/10 transition-all"
              aria-label="Phone"
            >
              <Phone size={16} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#8899bb] hover:text-[#38bdf8] hover:border-[#38bdf8]/30 hover:bg-[#38bdf8]/10 transition-all"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
          </div>
        </div>

        {/* Profile image */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative">
            {/* Decorative rings */}
            <div className="absolute inset-0 rounded-full border-2 border-[#38bdf8]/20 scale-110 animate-pulse" />
            <div className="absolute inset-0 rounded-full border border-[#38bdf8]/10 scale-125" />

            {/* Image container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-[#38bdf8]/30 glow-accent">
              <img
                ref={imgRef}
                src="/WhatsApp_Image_2026-06-13_at_12.31.35_PM.jpeg"
                alt="Tony Andrews S"
                className="w-full h-full object-cover object-top transition-all duration-700"
                style={{ opacity: 0, transform: 'scale(1.05)' }}
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060d1f]/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-[#0c1630] border border-[#38bdf8]/30 text-xs font-semibold text-[#38bdf8] whitespace-nowrap shadow-xl">
              2+ Years Experience
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8899bb] hover:text-[#38bdf8] transition-colors group"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
