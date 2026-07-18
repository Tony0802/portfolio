import { useRef, useEffect, useState } from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const experiences = [
  {
    company: 'Chain-Sys Private Limited',
    role: 'Software Engineer',
    period: '2026 – Present',
    location: 'Chennai, India',
    type: 'Full-time',
    current: true,
    color: '#38bdf8',
    highlights: [
      'Worked on enterprise-level ticketing and release management system (AppTrack) built using Spring Boot.',
      'Handled Service Requests (Bug, Change Request, Support) by analyzing issues and implementing fixes.',
      'Maintained and updated backend logic using Java, Spring Boot, and Hibernate/JPA.',
      'Debugged and resolved production issues, ensuring minimal downtime and improved application stability.',
    ],
    tech: ['Java', 'Spring Boot', 'Hibernate', 'JPA', 'MySQL'],
  },
  {
    company: 'CognitiveMobile Technology Pvt. Ltd.',
    role: 'Associate Software Engineer',
    period: '2024 – 2025',
    location: 'Chennai, India',
    type: 'Full-time',
    current: false,
    color: '#818cf8',
    highlights: [
      'Designed and developed a real-time chat application supporting one-to-one messaging, group chat, and user management.',
      'Implemented event-driven microservices architecture using Apache Kafka, improving system scalability and reliability.',
      'Developed a dynamic frontend using ReactJS with WebSocket-based real-time messaging for instant communication.',
      'Applied Spring Cloud for microservices management, enabling modular development and easier system maintenance.',
    ],
    tech: ['Java', 'Spring Boot', 'ReactJS', 'Kafka', 'WebSocket', 'Spring Cloud', 'MySQL'],
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={ref} className="py-24 bg-[#060d1f] dot-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <Briefcase size={18} className="text-[#38bdf8]" />
            <span className="text-xs font-semibold text-[#38bdf8] tracking-widest uppercase">Work History</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            Experience
          </h2>
          <div className="section-divider" />
        </div>

        <div className="relative space-y-8">
          {/* Vertical line */}
          <div className="absolute left-4 top-6 bottom-6 w-px bg-gradient-to-b from-[#38bdf8] via-[#818cf8]/50 to-transparent hidden md:block" />

          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`relative pl-0 md:pl-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Dot */}
              <div
                className="absolute left-0 top-6 w-9 h-9 rounded-full border-2 hidden md:flex items-center justify-center -translate-y-1/2"
                style={{ borderColor: exp.color, backgroundColor: `${exp.color}15` }}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: exp.color }} />
              </div>

              <div className="bg-[#0c1630] border border-[rgba(56,189,248,0.12)] rounded-2xl p-6 md:p-8 card-hover">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full bg-[#38bdf8]/15 text-[#38bdf8] text-xs font-semibold border border-[#38bdf8]/25">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-base font-semibold" style={{ color: exp.color }}>
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5 text-right shrink-0">
                    <div className="flex items-center gap-1.5 text-[#8899bb] text-sm md:justify-end">
                      <Calendar size={13} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#8899bb] text-sm md:justify-end">
                      <MapPin size={13} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[#8899bb] text-sm leading-relaxed">
                      <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: exp.color }} />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-[#c8d8f0]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
