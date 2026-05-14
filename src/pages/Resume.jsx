import { motion } from 'framer-motion';
import { FaDownload, FaGraduationCap, FaBriefcase, FaCertificate } from 'react-icons/fa';

const Resume = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Resume</h2>
          <div className="w-24 h-1 bg-brand-red rounded-full glow-box"></div>
        </div>
        <a 
          href="/resume.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-8 py-3 rounded-full bg-brand-red text-white font-medium hover:bg-brand-crimson transition-all glow-box"
        >
          <FaDownload /> Download PDF
        </a>
      </div>

      <div className="space-y-12">
        {/* Education Section */}
        <motion.section 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glassmorphism p-8 rounded-2xl border-white/5"
        >
          <div className="flex items-center gap-3 mb-6">
            <FaGraduationCap className="text-3xl text-brand-red" />
            <h3 className="text-2xl font-bold text-white">Education</h3>
          </div>
          <div className="border-l-2 border-brand-red/30 pl-6 relative">
            <div className="absolute w-3 h-3 bg-brand-red rounded-full -left-[7px] top-2 glow-box"></div>
            <h4 className="text-xl font-bold text-white">B.Tech in Computer Science and Engineering</h4>
            <p className="text-brand-red font-medium mb-2">Oriental Institute of Science and Technology, Bhopal</p>
            <p className="text-gray-400">CGPA: <span className="text-white font-bold">9.05</span></p>
          </div>
        </motion.section>

        {/* Certifications Section */}
        <motion.section 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glassmorphism p-8 rounded-2xl border-white/5"
        >
          <div className="flex items-center gap-3 mb-6">
            <FaCertificate className="text-3xl text-brand-red" />
            <h3 className="text-2xl font-bold text-white">Certifications</h3>
          </div>
          <div className="space-y-6">
            <div className="border-l-2 border-brand-red/30 pl-6 relative">
              <div className="absolute w-3 h-3 bg-brand-red rounded-full -left-[7px] top-2"></div>
              <h4 className="text-lg font-bold text-white">NPTEL Certification in Modern C++</h4>
              <p className="text-gray-400">Comprehensive certification in advanced C++ programming concepts.</p>
            </div>
            <div className="border-l-2 border-brand-red/30 pl-6 relative">
              <div className="absolute w-3 h-3 bg-brand-red rounded-full -left-[7px] top-2"></div>
              <h4 className="text-lg font-bold text-white">Elite + Silver NPTEL Certification in DBMS</h4>
              <p className="text-gray-400">Database Management Systems Certification with Elite + Silver grade.</p>
            </div>
          </div>
        </motion.section>

        {/* Skills Overview */}
        <motion.section 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glassmorphism p-8 rounded-2xl border-white/5"
        >
          <div className="flex items-center gap-3 mb-6">
            <FaBriefcase className="text-3xl text-brand-red" />
            <h3 className="text-2xl font-bold text-white">Skills Overview</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {['C++', 'React', 'Node.js', 'LangChain', 'MongoDB', 'Python', 'WebRTC', 'Tailwind CSS'].map((skill, index) => (
              <span key={index} className="px-4 py-2 bg-white/5 rounded-md text-gray-300 border border-white/10">
                {skill}
              </span>
            ))}
          </div>
        </motion.section>

      </div>
    </motion.div>
  );
};

export default Resume;
