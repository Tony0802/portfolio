import { Mail, Phone, Linkedin, Download, MapPin, Send } from 'lucide-react';

const contactItems = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'tonyandrews0802@gmail.com',
    href: 'mailto:tonyandrews0802@gmail.com',
    color: '#38bdf8',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+91 9952979159',
    href: 'tel:+919952979159',
    color: '#10b981',
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    value: 'tonyandrews8222',
    href: 'https://linkedin.com/in/tonyandrews8222',
    color: '#818cf8',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Chennai, India',
    href: null,
    color: '#f59e0b',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#060d1f] dot-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <Send size={18} className="text-[#38bdf8]" />
            <span className="text-xs font-semibold text-[#38bdf8] tracking-widest uppercase">Get in Touch</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            Contact
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Let's build something together
            </h3>
            <p className="text-[#8899bb] leading-relaxed mb-8">
              I'm currently open to new opportunities — whether it's a full-time role, freelance project, or just a conversation about technology. My inbox is always open.
            </p>

            <div className="space-y-4">
              {contactItems.map(({ icon, label, value, href, color }) => (
                <div key={label} className="flex items-center gap-4 group">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200"
                    style={{ background: `${color}12`, border: `1px solid ${color}25`, color }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs text-[#8899bb] mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-white hover:text-[#38bdf8] transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-white">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — CTA card */}
          <div className="bg-gradient-to-br from-[#0c1630] to-[#111d3a] border border-[rgba(56,189,248,0.15)] rounded-3xl p-8 md:p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#38bdf8]/10 border border-[#38bdf8]/20 flex items-center justify-center mx-auto mb-6">
              <Download size={24} className="text-[#38bdf8]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Download My Resume</h3>
            <p className="text-[#8899bb] text-sm leading-relaxed mb-8">
              Get a complete overview of my experience, technical skills, projects, and certifications in one document.
            </p>
            <a
              href="/TonyAndrews-SoftwareEngineer.pdf"
              download
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#38bdf8] text-[#060d1f] font-bold text-sm hover:bg-[#7dd3fc] transition-all duration-200 hover:shadow-lg hover:shadow-[#38bdf8]/25 group"
            >
              <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" />
              Download Resume
            </a>

            <div className="mt-8 pt-8 border-t border-white/5">
              <p className="text-xs text-[#8899bb] mb-4">Or reach out directly</p>
              <a
                href="mailto:tonyandrews0802@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#38bdf8]/30 text-[#38bdf8] text-sm font-semibold hover:bg-[#38bdf8]/10 transition-all"
              >
                <Mail size={14} />
                Send an Email
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-6 mt-24 pt-8 border-t border-[rgba(56,189,248,0.08)]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#8899bb] text-sm">
            Copy rights © 2026 Tony Andrews S
          </p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="text-xs text-[#8899bb] hover:text-[#38bdf8] transition-colors">Back to top</a>
            <a href="mailto:tonyandrews0802@gmail.com" className="text-xs text-[#8899bb] hover:text-[#38bdf8] transition-colors">Email</a>
            <a href="https://linkedin.com/in/tonyandrews8222" target="_blank" rel="noopener noreferrer" className="text-xs text-[#8899bb] hover:text-[#38bdf8] transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
