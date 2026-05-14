import { motion } from 'framer-motion';

const experiences = [
  {
    period: 'Present',
    title: 'AI/LLM Exploration',
    description: 'Currently exploring and building scalable intelligent systems using Generative AI, LangChain, and integrating LLMs like Groq into web applications. Developing context-aware applications like the YouTube AI Assistant.'
  },
  {
    period: 'Recent',
    title: 'Real-time App Development',
    description: 'Built complex real-time applications, including a peer-to-peer Video Chat Application using WebRTC and Node.js for live streaming and secure communication.'
  },
  {
    period: 'Ongoing',
    title: 'MERN Stack Journey',
    description: 'Mastering Full Stack Development through building responsive, modern applications using MongoDB, Express.js, React, and Node.js. Implementing complex features like authentication and REST APIs.'
  },
  {
    period: 'Foundation',
    title: 'DSA and Competitive Programming',
    description: 'Built a strong foundation in problem-solving and algorithms using C++. Solved over 250+ DSA problems, improving logical thinking and optimization skills.'
  }
];

const Experience = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Experience Journey</h2>
        <div className="w-24 h-1 bg-brand-red mx-auto rounded-full glow-box"></div>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-red via-brand-crimson to-transparent opacity-30"></div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-brand-red rounded-full glow-box z-10 border-4 border-brand-dark top-6 md:top-auto"></div>

              {/* Content Box */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0">
                <div className={`glassmorphism p-6 rounded-2xl border-white/5 hover:border-brand-red/30 transition-colors ${index % 2 === 0 ? 'md:ml-12' : 'md:mr-12'}`}>
                  <span className="inline-block px-3 py-1 bg-brand-red/20 text-brand-red rounded-full text-xs font-bold mb-3 border border-brand-red/30">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                  <p className="text-gray-400">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
