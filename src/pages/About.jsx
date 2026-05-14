import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { label: 'DSA Problems Solved', value: '250+' },
    { label: 'Major Projects', value: '4+' },
    { label: 'Branch Topper', value: '3×' },
    { label: 'Institute Topper', value: '1×' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">About Me</h2>
        <div className="w-24 h-1 bg-brand-red mx-auto rounded-full glow-box"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Personal Info & Content */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glassmorphism p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-semibold mb-6 text-brand-red">Personal Information</h3>
          <ul className="space-y-4 text-gray-300 mb-8">
            <li><strong className="text-white">Name:</strong> Nikhil Kushwaha</li>
            <li><strong className="text-white">Location:</strong> Bhopal, Madhya Pradesh</li>
            <li><strong className="text-white">College:</strong> Oriental Institute of Science and Technology, Bhopal</li>
            <li><strong className="text-white">Branch:</strong> Computer Science Engineering</li>
            <li><strong className="text-white">CGPA:</strong> 9.05</li>
          </ul>

          <h3 className="text-2xl font-semibold mb-4 text-brand-red">My Journey</h3>
          <ul className="space-y-2 text-gray-400 list-disc list-inside">
            <li>Passionate about AI and Full Stack Development</li>
            <li>Strong foundation in C++, DSA, and problem solving</li>
            <li>Interested in scalable intelligent systems</li>
            <li>Exploring Generative AI and LangChain</li>
            <li>Loves building modern responsive applications</li>
            <li>Interested in real-time systems and AI-powered products</li>
          </ul>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glassmorphism p-6 rounded-2xl text-center flex flex-col justify-center items-center h-48 border-brand-red/20 hover:border-brand-red/50 transition-colors group"
            >
              <span className="text-5xl font-bold text-white mb-2 group-hover:glow-text group-hover:text-brand-red transition-all">
                {stat.value}
              </span>
              <span className="text-gray-400 font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
