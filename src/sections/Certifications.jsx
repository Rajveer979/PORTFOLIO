import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaExternalLinkAlt, FaUniversity } from 'react-icons/fa';
import { SiGoogle } from 'react-icons/si';
import { trackEvent } from '../analytics/ga4';
import CertificateModal from '../components/CertificateModal';

const certifications = [
  {
    title: 'Design and Analysis of Algorithms',
    issuer: 'NPTEL, IIT Madras',
    date: '2024',
    previewSrc: '/certificates/nptel-algorithms.jpeg',
    downloadSrc: '/certificates/nptel-algorithms.jpeg',
    logo: FaUniversity,
    logoLabel: 'NPTEL / IIT Madras',
  },
  {
    title: 'Programming, Data Structures and Algorithms using Python',
    issuer: 'NPTEL, IIT Madras',
    date: '2024',
    previewSrc: '/certificates/nptel-programming-dsa-python.jpeg',
    downloadSrc: '/certificates/nptel-programming-dsa-python.jpeg',
    logo: FaUniversity,
    logoLabel: 'NPTEL / IIT Madras',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google',
    date: '2024',
    previewSrc: '/certificates/google-ai-essentials-photo.png',
    downloadSrc: '/certificates/google-ai-essentials.pdf',
    logo: SiGoogle,
    logoLabel: 'Google',
  },
  {
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL, IIT Madras',
    date: '2026',
    previewSrc: '/certificates/nptel-introduction-to-machine-learning.png',
    downloadSrc: '/certificates/nptel-introduction-to-machine-learning.pdf',
    logo: FaUniversity,
    logoLabel: 'NPTEL / IIT Madras',
  },
];

export default function Certifications() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <section id="certifications" className="py-20 relative bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 text-[var(--text-primary)] heading-glow">Certifications</h2>
          <p className="text-lg text-[var(--text-secondary)]">
            Professional certifications and achievements
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {certifications.map((cert, index) => {
            const Logo = cert.logo;

            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, rotateY: -8, rotateX: 6, transition: { type: "spring", stiffness: 170, damping: 22, mass: 0.8 } }}
                className="glass rounded-2xl p-8 shadow-lg glow-card project-card transform-3d hover-glow"
              >
                <div className="h-24 rounded-2xl border border-[var(--accent-border)] bg-[var(--card-bg)] flex items-center justify-center mb-6">
                  <div className="text-center">
                    <Logo className="mx-auto text-4xl text-[var(--accent)] mb-2" />
                    <p className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                      {cert.logoLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <FaAward className="text-[var(--accent)]" />
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                </div>

                <p className="text-[var(--text-secondary)] mb-6">{cert.issuer}</p>

                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() => { setSelected(cert); setOpen(true); trackEvent('certificate_view', { title: cert.title, issuer: cert.issuer, source: 'certifications' }); }}
                    className="inline-flex items-center justify-center w-auto gap-2 rounded-xl bg-transparent text-[var(--accent)] font-semibold px-4 py-2 border border-[var(--accent-border)] hover:bg-[var(--accent-dim)] transition-all duration-300 text-[12px]"
                  >
                    <FaExternalLinkAlt /> View Certificate
                  </button>
                  <a
                    href={cert.downloadSrc}
                    download
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('certificate_download', { title: cert.title, issuer: cert.issuer, source: 'certifications' })}
                    className="inline-flex items-center justify-center w-auto gap-2 rounded-xl bg-[var(--accent)] text-[#07090f] font-semibold px-4 py-2 border border-[var(--accent)]/60 hover:bg-[var(--accent)]/90 transition-all duration-300 text-[12px]"
                  >
                    Download Certificate
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <CertificateModal
        open={open}
        setOpen={setOpen}
        title={selected ? selected.title : 'Certificate'}
        issuer={selected ? selected.issuer : ''}
        previewSrc={selected ? selected.previewSrc : ''}
        downloadSrc={selected ? selected.downloadSrc : ''}
      />
    </section>
  );
}
