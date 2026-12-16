import { motion } from 'framer-motion';
import { Layout, Server, Brain } from 'lucide-react';

const skillGroups = [
  {
    title: 'Frontend',
    icon: Layout,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
  },
  {
    title: 'Backend & Database',
    icon: Server,
    skills: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'AI & Programming',
    icon: Brain,
    skills: ['Python', 'Machine Learning'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-12 relative bg-[var(--bg-primary)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 text-[var(--text-primary)] heading-glow">Skills</h2>
          <p className="text-lg text-[var(--text-secondary)]">
            Technologies I work with
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {skillGroups.map((group, groupIndex) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, rotateY: -8, rotateX: 6, transition: { type: "spring", stiffness: 170, damping: 22, mass: 0.8 } }}
                className="glass rounded-2xl p-8 shadow-lg glow-card project-card transform-3d hover-glow flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="text-2xl text-[var(--accent)]" />
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">{group.title}</h3>
                </div>

                <div className="h-px bg-[var(--border-color)] mb-4" />

                <ul className="flex flex-wrap gap-2 mt-auto">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: skillIndex * 0.03 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2, transition: { duration: 0.2 } }}
                      className="skill-chip rounded-full border border-[var(--accent)] bg-white/5 px-4 py-2 text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent-dim)]"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
