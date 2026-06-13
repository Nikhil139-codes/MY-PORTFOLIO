import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaCertificate, FaCode } from 'react-icons/fa';

const achievements = [
  {
    title: '1× Institute Topper',
    description: 'Secured the highest academic standing across the entire institute.',
    icon: <FaTrophy className="text-4xl text-yellow-400" />,
    color: 'border-yellow-400/30 hover:border-yellow-400/80',
    glow: 'group-hover:shadow-[0_0_30px_rgba(250,204,21,0.4)]'
  },
  {
    title: '4× Branch Topper',
    description: 'Consistently ranked first in Computer Science Engineering branch.',
    icon: <FaMedal className="text-4xl text-blue-400" />,
    color: 'border-blue-400/30 hover:border-blue-400/80',
    glow: 'group-hover:shadow-[0_0_30px_rgba(96,165,250,0.4)]'
  },
  {
    title: 'Elite + Silver NPTEL Certification',
    description: 'Database Management Systems (DBMS) Certification with Elite + Silver grade.',
    icon: <FaCertificate className="text-4xl text-gray-300" />,
    color: 'border-gray-400/30 hover:border-gray-400/80',
    glow: 'group-hover:shadow-[0_0_30px_rgba(156,163,175,0.4)]'
  },
  {
    title: 'NPTEL Certification in Modern C++',
    description: 'Completed comprehensive certification in Modern C++ programming concepts.',
    icon: <FaCertificate className="text-4xl text-brand-red" />,
    color: 'border-brand-red/30 hover:border-brand-red/80',
    glow: 'group-hover:shadow-[0_0_30px_rgba(255,0,60,0.4)]'
  },
  {
    title: '250+ DSA Problems Solved',
    description: 'Strong problem-solving skills developed through rigorous competitive programming.',
    icon: <FaCode className="text-4xl text-green-400" />,
    color: 'border-green-400/30 hover:border-green-400/80',
    glow: 'group-hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]'
  }
];

const Achievements = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Achievements</h2>
        <div className="w-24 h-1 bg-brand-red mx-auto rounded-full glow-box"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className={`group glassmorphism p-8 rounded-2xl border transition-all duration-300 ${item.color} ${item.glow} flex flex-col items-center text-center`}
          >
            <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
            <p className="text-gray-400">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Achievements;
