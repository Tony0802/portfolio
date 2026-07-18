import { useRef, useEffect, useState } from 'react';
import { FolderOpen, ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Backend Microservices',
    description:
      'Scalable e-commerce backend built from scratch using Java Spring Boot and MySQL, following a microservices architecture with centralized routing and service discovery.',
    highlights: [
      'Developed core Product and Order services with separate databases',
      'Implemented centralized routing via API Gateway and service discovery with Eureka',
      'Integrated service-to-service communication using Spring WebClient',
      'Production-ready architecture with real-world best practices',
    ],
    tech: ['Java', 'Spring Boot', 'MySQL', 'Spring Cloud', 'API Gateway', 'Eureka', 'WebClient', 'Microservices'],
    color: '#38bdf8',
    icon: '🛒',
    category: 'Backend',
  },
  {
    title: 'Real-Time Chat Application',
    description:
      'Full-featured chat platform supporting one-to-one messaging, group chats, and user management with event-driven microservices and WebSocket-based real-time communication.',
    highlights: [
      'WebSocket integration for instant bidirectional messaging',
      'Apache Kafka for event-driven, scalable message delivery',
      'ReactJS frontend with dynamic UI and real-time updates',
      'Spring Cloud for modular microservice management',
    ],
    tech: ['Java', 'Spring Boot', 'ReactJS', 'Kafka', 'WebSocket', 'Spring Cloud', 'MySQL'],
    color: '#818cf8',
    icon: '💬',
    category: 'Full-Stack',
  },
  {
    title: 'Course Registration System',
    description:
      'Full-stack web application for managing course enrollments with dynamic form submission and real-time data display.',
    highlights: [
      'Spring Boot & Hibernate backend for reliable data persistence',
      'Dynamic HTML/CSS/JS frontend with real-time course and student data',
      'MySQL database for structured course and enrollment management',
    ],
    tech: ['Spring Boot', 'Hibernate', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    color: '#10b981',
    icon: '📚',
    category: 'Full-Stack',
  },
];

export default function Projects() {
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
    <section id="projects" ref={ref} className="py-24 bg-[#060d1f] dot-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <FolderOpen size={18} className="text-[#38bdf8]" />
            <span className="text-xs font-semibold text-[#38bdf8] tracking-widest uppercase">Portfolio</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            Projects
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group bg-[#0c1630] border border-[rgba(56,189,248,0.12)] rounded-2xl p-6 flex flex-col card-hover transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="text-3xl mb-3">{project.icon}</div>
                  <span
                    className="px-2 py-0.5 rounded text-xs font-semibold"
                    style={{ color: project.color, background: `${project.color}15` }}
                  >
                    {project.category}
                  </span>
                </div>
                <ExternalLink
                  size={16}
                  className="text-[#8899bb] opacity-0 group-hover:opacity-100 transition-opacity mt-1"
                />
              </div>

              <h3 className="text-lg font-bold text-white mb-3 leading-tight">{project.title}</h3>
              <p className="text-[#8899bb] text-sm leading-relaxed mb-5">{project.description}</p>

              {/* Highlights */}
              <ul className="space-y-2 mb-6 flex-1">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-xs text-[#8899bb] leading-relaxed">
                    <ArrowRight size={12} className="mt-0.5 shrink-0" style={{ color: project.color }} />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded-md text-xs font-medium bg-white/5 text-[#8899bb]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
