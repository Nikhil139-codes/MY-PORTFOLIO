import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'YouTube AI Assistant (RAG System)',
    description: 'Built an AI-powered assistant that answers questions from YouTube video transcripts using FAISS semantic search and Groq LLM for context-aware responses.',
    tech: ['React', 'Node.js', 'LangChain', 'FAISS', 'Groq API'],
    github: 'https://github.com/Nikhil139-codes/Youtube-AI-Assistant-RAG-.git',
    demo: 'https://youtube-ai-assistant-oyf2km6yj-nikhils-projects-9f36398e.vercel.app/',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'DeepFace Surveillance System',
    description: 'Designed an AI-based surveillance and movement tracking system using DeepFace and computer vision for real-time face recognition and monitoring.',
    tech: ['Python', 'OpenCV', 'DeepFace'],
    github: 'https://github.com/Nikhil139-codes/Staff-tracker.git',
    demo: 'https://staff-tracker-2.onrender.com',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Video Chat Application',
    description: 'Real-time video calling application using WebRTC with secure peer-to-peer communication and live audio/video streaming.',
    tech: ['React', 'WebRTC', 'Node.js'],
    github: 'https://github.com/Nikhil139-codes',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'JavaScript LLM Model',
    description: 'Created a lightweight LLM-style intelligent text generation model using JavaScript concepts and token prediction logic.',
    tech: ['JavaScript'],
    github: 'https://github.com/Nikhil139-codes',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop'
  }
];

const Projects = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Featured Projects</h2>
        <div className="w-24 h-1 bg-brand-red mx-auto rounded-full glow-box"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group glassmorphism rounded-2xl overflow-hidden border border-white/10 hover:border-brand-red/50 transition-all duration-500 hover:glow-box"
          >
            <div className="h-64 overflow-hidden relative">
              <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-transparent transition-all duration-500 z-10"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-red transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-6 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-brand-red border border-brand-red/20">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
                >
                  <FaGithub /> Source
                </a>
                <a 
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2 rounded-full bg-brand-red hover:bg-brand-crimson text-white transition-colors glow-box"
                >
                  <FaExternalLinkAlt size={14} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Projects;
