import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication Systems']
  },
  {
    category: 'AI / ML',
    skills: ['LangChain', 'Generative AI', 'RAG Systems', 'LLM Concepts']
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'Redis']
  },
  {
    category: 'Programming Languages',
    skills: ['C++', 'Python', 'JavaScript']
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman']
  },
  {
    category: 'Other Technologies',
    skills: ['JWT', 'WebRTC', 'WebSocket', 'Mongoose']
  }
];

const Skills = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Technical Skills</h2>
        <div className="w-24 h-1 bg-brand-red mx-auto rounded-full glow-box"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillsData.map((group, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="glassmorphism p-8 rounded-2xl border-white/5 hover:border-brand-red/30 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-6 text-brand-red">{group.category}</h3>
            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill, sIndex) => (
                <span 
                  key={sIndex}
                  className="px-4 py-2 bg-white/5 hover:bg-brand-red/20 rounded-full text-sm font-medium text-gray-300 hover:text-white border border-white/10 hover:border-brand-red/50 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Skills;
