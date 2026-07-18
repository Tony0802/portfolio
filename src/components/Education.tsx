import { GraduationCap, Award, Calendar } from 'lucide-react';

const education = [
  {
    institution: 'Don Bosco College, Yelagiri',
    degree: 'Bachelor of Science — Computer Science',
    period: '2019 – 2022',
    description: 'Completed a comprehensive undergraduate program in Computer Science, building a strong foundation in programming, data structures, algorithms, and software engineering principles.',
  },
];

const certifications = [
  {
    title: 'Oracle Certified Java SE 11 Developer',
    issuer: 'NSDL',
    color: '#f59e0b',
    icon: '☕',
  },
  {
    title: 'Backend Development Internship',
    issuer: 'Shiash Info Solutions',
    color: '#38bdf8',
    icon: '🖥️',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#0c1630]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-3">
                <GraduationCap size={18} className="text-[#38bdf8]" />
                <span className="text-xs font-semibold text-[#38bdf8] tracking-widest uppercase">Academic</span>
              </div>
              <h2 className="font-display text-4xl font-bold text-white mb-3">Education</h2>
              <div className="section-divider" />
            </div>

            {education.map((edu) => (
              <div
                key={edu.institution}
                className="bg-[#111d3a] border border-[rgba(56,189,248,0.12)] rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#38bdf8]" />
                  <span className="text-xs text-[#38bdf8] font-semibold">B.Sc. Computer Science</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{edu.institution}</h3>
                <p className="text-sm text-[#8899bb] mb-3">{edu.degree}</p>
                <div className="flex items-center gap-1.5 text-[#8899bb] text-sm mb-4">
                  <Calendar size={13} />
                  <span>{edu.period}</span>
                </div>
                <p className="text-sm text-[#8899bb] leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-3">
                <Award size={18} className="text-[#f59e0b]" />
                <span className="text-xs font-semibold text-[#f59e0b] tracking-widest uppercase">Credentials</span>
              </div>
              <h2 className="font-display text-4xl font-bold text-white mb-3">Certifications</h2>
              <div className="w-14 h-0.5 rounded bg-gradient-to-r from-[#f59e0b] to-transparent" />
            </div>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="bg-[#111d3a] border border-[rgba(56,189,248,0.12)] rounded-2xl p-6 card-hover flex items-start gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}25` }}
                  >
                    {cert.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">{cert.title}</h3>
                    <p className="text-sm font-medium" style={{ color: cert.color }}>{cert.issuer}</p>
                  </div>
                </div>
              ))}

              {/* Summary card */}
              <div className="bg-gradient-to-br from-[#38bdf8]/10 to-[#818cf8]/10 border border-[#38bdf8]/20 rounded-2xl p-6 mt-6">
                <h3 className="text-base font-bold text-white mb-2">Continuous Learner</h3>
                <p className="text-sm text-[#8899bb] leading-relaxed">
                  Committed to staying current with modern Java ecosystem, cloud-native patterns, and distributed system design. Regularly experimenting with new technologies through personal projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
