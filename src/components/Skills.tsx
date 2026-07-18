import { Code2 } from 'lucide-react';

const techStack = [
  { category: 'Core', items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Hibernate', 'JPA'] },
  { category: 'Frontend', items: ['ReactJS', 'JavaScript', 'HTML5', 'CSS3', 'WebSocket'] },
  { category: 'Databases', items: ['MySQL', 'Oracle DB'] },
  { category: 'Messaging', items: ['Apache Kafka', 'Spring Cloud', 'Microservices', 'REST APIs', 'API Gateway', 'Eureka'] },
  { category: 'DevOps & Tools', items: ['Docker', 'Kubernetes', 'AWS', 'AWS S3', 'Git', 'Postman', 'IntelliJ IDEA', 'VS Code'] },
];

const categoryColors: Record<string, string> = {
  Core: '#38bdf8',
  Frontend: '#f59e0b',
  Databases: '#10b981',
  Messaging: '#818cf8',
  'DevOps & Tools': '#f472b6',
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0c1630]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <Code2 size={18} className="text-[#38bdf8]" />
            <span className="text-xs font-semibold text-[#38bdf8] tracking-widest uppercase">Tech Stack</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            Skills
          </h2>
          <div className="section-divider" />
        </div>

        <div className="space-y-8">
          {techStack.map(({ category, items }) => (
            <div key={category} className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="md:w-36 shrink-0 pt-1">
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: categoryColors[category] }}
                >
                  {category}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-white/90 border transition-all duration-200 hover:scale-105 cursor-default"
                    style={{
                      background: `${categoryColors[category]}10`,
                      borderColor: `${categoryColors[category]}25`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${categoryColors[category]}20`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${categoryColors[category]}50`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${categoryColors[category]}10`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${categoryColors[category]}25`;
                    }}
                  >
                    {item}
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
