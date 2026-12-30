import { useState } from 'react';
import { motion } from 'framer-motion';
import { trackEvent } from '../analytics/ga4';
import CertificateModal from '../components/CertificateModal';

const DOWNLOAD_SRC = '/certificates/internship-selfdriven-careers.pdf';
const PREVIEW_SRC = '/certificates/internship-selfdriven-careers.png';

const exposure = [
  'AI-assisted software development with Kilo Code, Ollama and Freebuff',
  'Agentic AI workflows, MCP, Skills, Harnesses, APIs and tool calling',
  'Prompt engineering, context windows, tokenization and hallucinations',
  'AI orchestration, model selection and model routing with OmniRoute and 9Router',
  'Terminal-based agentic development, CI/CD concepts and Docker',
  'Hands-on exposure to Handy, Freebuff Desktop, T3 Code, Herder and Obsidian',
];

const projects = [
  'Built and presented a personal portfolio website using AI-assisted workflows',
  'Participated in the Novita × Kilo Code Hackathon',
];

const chips = ['Kilo Code', 'Ollama', 'Freebuff', 'MCP', 'OmniRoute', '9Router', 'Docker'];

export default function Experience() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section id="experience" className="py-20 relative bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-[var(--text-primary)] heading-glow">Experience</h2>
            <p className="text-lg text-[var(--text-secondary)]">Internship and practical exposure</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, rotateY: -8, rotateX: 6, transition: { type: "spring", stiffness: 170, damping: 22, mass: 0.8 } }}
            className="glass rounded-2xl p-8 shadow-lg glow-card project-card transform-3d hover-glow flex flex-col lg:flex-row gap-8 lg:gap-12"
          >
            <div className="lg:w-1/3">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent)]/10 text-[var(--accent)] text-[10px] font-semibold uppercase tracking-wider">Internship</span>
                <span className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-[var(--text-secondary)] text-[10px] font-medium">Completed</span>
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">AI Engineering & Agentic Systems Intern</h3>
              <p className="text-[var(--text-secondary)] text-sm mb-6 font-medium">SelfDriven Careers</p>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="self-start w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-0.5"></span>
                  <div>
                    <div className="text-[var(--text-primary)] text-sm font-medium">1 May 2026 – 30 Jun 2026</div>
                    <div className="text-[var(--text-secondary)] text-xs mt-0.5">2 months · Surat, Gujarat</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="self-start w-1.5 h-1.5 rounded-full bg-white/10 mt-0.5"></span>
                  <div>
                    <div className="text-[var(--text-primary)] text-sm font-medium">Issued 30 June 2026</div>
                    <div className="text-[var(--text-secondary)] text-xs mt-0.5">Certificate of completion</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <span key={chip} className="skill-chip rounded-full border border-[var(--accent)] bg-white/5 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:w-2/3 space-y-5">
              <h4 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-2">What I worked on</h4>
              <ul className="space-y-2.5">
                {exposure.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[var(--text-secondary)] text-sm leading-relaxed">
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--accent)]"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <h4 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-2">Projects & participation</h4>
              <ul className="space-y-2.5">
                {projects.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[var(--text-secondary)] text-sm leading-relaxed">
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--accent)]"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => { setOpen(true); trackEvent('certificate_view', { title: 'AI Engineering & Agentic Systems Intern', issuer: 'SelfDriven Careers', source: 'experience' }); }}
                  className="inline-flex items-center justify-center w-auto gap-2 rounded-xl bg-transparent text-[var(--accent)] font-semibold px-4 py-2 border border-[var(--accent-border)] hover:bg-[var(--accent-dim)] transition-all duration-300"
                >
                  View Certificate
                </button>
                <a
                  href={DOWNLOAD_SRC}
                  download="SelfDriven_Careers_Internship_Certificate.pdf"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('certificate_download', { title: 'AI Engineering & Agentic Systems Intern', issuer: 'SelfDriven Careers', source: 'experience' })}
                  className="inline-flex items-center justify-center w-auto gap-2 rounded-xl bg-[var(--accent)] text-[#07090f] font-semibold px-4 py-2 border border-[var(--accent)]/60 hover:bg-[var(--accent)]/90 transition-all duration-300"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CertificateModal
        open={open}
        setOpen={setOpen}
        title="AI Engineering & Agentic Systems Intern"
        issuer="SelfDriven Careers"
        previewSrc={PREVIEW_SRC}
        downloadSrc={DOWNLOAD_SRC}
      />
    </>
  );
}
