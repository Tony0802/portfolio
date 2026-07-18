import { useRef, useEffect, useState } from 'react';
import { User, Cpu, Database, Wrench } from 'lucide-react';

const skillCategories = [
  {
    icon: <Cpu size={18} />,
    label: 'Languages & Frontend',
    skills: [
      { name: 'Java (Core & Advanced)', level: 92 },
      { name: 'Spring Boot', level: 88 },
      { name: 'ReactJS', level: 78 },
      { name: 'JavaScript', level: 76 },
      { name: 'HTML / CSS', level: 80 },
    ],
  },
  {
    icon: <Database size={18} />,
    label: 'Frameworks & Databases',
    skills: [
      { name: 'Hibernate / JPA', level: 85 },
      { name: 'Spring MVC', level: 82 },
      { name: 'Spring Security', level: 75 },
      { name: 'MySQL', level: 84 },
      { name: 'Oracle DB', level: 68 },
    ],
  },
  {
    icon: <Wrench size={18} />,
    label: 'Tools & DevOps',
    skills: [
      { name: 'Docker / Kubernetes', level: 70 },
      { name: 'AWS / AWS S3', level: 68 },
      { name: 'Apache Kafka', level: 72 },
      { name: 'Git', level: 85 },
      { name: 'Postman / IntelliJ', level: 90 },
    ],
  },
];

function SkillBar({ name, level, visible }: { name: string; level: number; visible: boolean }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-[#c8d8f0]">{name}</span>
        <span className="text-[#38bdf8] font-semibold text-xs">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#818cf8] transition-all duration-1000 ease-out"
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function About() {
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
    <section id="about" ref={ref} className="py-24 bg-[#0c1630]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <User size={18} className="text-[#38bdf8]" />
            <span className="text-xs font-semibold text-[#38bdf8] tracking-widest uppercase">About Me</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            Who I Am
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Bio */}
          <div className="space-y-6">
            <p className="text-[#8899bb] leading-relaxed text-base">
              I'm a <span className="text-white font-medium">Java Developer & Full-Stack Engineer</span> based in Chennai, India with hands-on experience building enterprise-grade applications and distributed systems.
            </p>
            <p className="text-[#8899bb] leading-relaxed text-base">
              Currently at <span className="text-[#38bdf8] font-medium">Chain-Sys Private Limited</span>, I work on the AppTrack ticketing and release management platform, resolving production issues and maintaining backend logic with Spring Boot and Hibernate.
            </p>
            <p className="text-[#8899bb] leading-relaxed text-base">
              Previously, I built a real-time chat application with <span className="text-white font-medium">WebSocket + Apache Kafka microservices</span> at CognitiveMobile Technology, serving both one-to-one and group messaging at scale.
            </p>
            <p className="text-[#8899bb] leading-relaxed text-base">
              I'm passionate about clean architecture, performance optimization, and delivering solutions that are both maintainable and scalable in Agile environments.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: '2+', label: 'Years Exp.' },
                { value: '4+', label: 'Projects' },
                { value: '2', label: 'Companies' },
              ].map(({ value, label }) => (
                <div key={label} className="bg-[#111d3a] border border-[rgba(56,189,248,0.12)] rounded-xl p-4 text-center">
                  <div className="font-display text-3xl font-bold text-[#38bdf8]">{value}</div>
                  <div className="text-xs text-[#8899bb] mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-8">
            {skillCategories.map((cat) => (
              <div key={cat.label} className="bg-[#111d3a] border border-[rgba(56,189,248,0.12)] rounded-2xl p-6 card-hover">
                <div className="flex items-center gap-2 mb-5">
                  <div className="text-[#38bdf8]">{cat.icon}</div>
                  <span className="text-sm font-semibold text-white">{cat.label}</span>
                </div>
                <div className="space-y-4">
                  {cat.skills.map((s) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} visible={visible} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
