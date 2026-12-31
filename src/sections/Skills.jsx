import { motion } from 'framer-motion';
import { Layout, Server, Bot } from 'lucide-react';

const skillGroups = [
  {
    title: 'Frontend',
    icon: Layout,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
  },
  {
    title: 'Backend & Database',
    icon: Server,
    skills: ['Node.js', 'Express', 'MongoDB', 'FastAPI'],
  },
  {
    title: 'AI Engineering & Agents',
    icon: Bot,
    skills: ['Python', 'Machine Learning', 'AI Agents', 'LLMs', 'Prompt Engineering', 'MCP', 'Tool Calling', 'AI Orchestration'],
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          whileHover={{ y: -4, transition: { type: 'spring', stiffness: 170, damping: 22 } }}
          className="glass rounded-2xl p-6 sm:p-8 shadow-lg glow-card project-card"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
            {skillGroups.map((group, groupIndex) => {
              const Icon = group.icon;

              return (
                <div
                  key={group.title}
                  className={
                    groupIndex > 0
                      ? 'border-t md:border-t-0 md:border-l border-[var(--border-color)] pt-6 md:pt-0 md:pl-8'
                      : ''
                  }
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="text-2xl text-[var(--accent)]" />
                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">{group.title}</h3>
                  </div>

                  <div className="h-px bg-[var(--border-color)] mb-4" />

                  <ul className="flex flex-wrap gap-2">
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
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
