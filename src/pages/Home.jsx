import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col-reverse lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <h2 className="text-xl md:text-2xl text-brand-red font-medium mb-2">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight glow-text text-white">
            Nikhil Kushwaha
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6 h-[40px]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-crimson">
              <Typewriter
                words={['Full Stack Developer','MERN Stack Developer', 'Generative AI Explorer']}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h3>
          
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Aspiring Full Stack Developer with strong problem-solving skills in C++ and DSA, building scalable AI-powered web applications using React, Node.js, LangChain, and modern web technologies.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
            <Link 
              to="/contact"
              className="px-8 py-3 rounded-full bg-brand-red text-white font-medium hover:bg-brand-crimson transition-all glow-box"
            >
              Hire Me
            </Link>
            <Link 
              to="/projects"
              className="px-8 py-3 rounded-full border border-brand-red text-brand-red font-medium hover:bg-brand-red hover:text-white transition-all"
            >
              View Projects
            </Link>
            <a 
              href="/resume.pdf" // Placeholder path for now
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full glassmorphism text-white font-medium flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              <FaDownload /> Resume
            </a>
          </div>

          <div className="flex gap-6 justify-center lg:justify-start text-gray-400">
            <a href="https://github.com/Nikhil139-codes" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red hover:-translate-y-1 transition-all duration-300">
              <FaGithub size={28} />
            </a>
            <a href="https://www.linkedin.com/in/nikhil-kushwaha-41240032a" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red hover:-translate-y-1 transition-all duration-300">
              <FaLinkedin size={28} />
            </a>
            <a href="mailto:kushwahanikhil431@gmail.com" className="hover:text-brand-red hover:-translate-y-1 transition-all duration-300">
              <FaEnvelope size={28} />
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center items-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 glow-box bg-gradient-to-tr from-brand-red to-brand-crimson">
            <div className="w-full h-full rounded-full overflow-hidden bg-brand-dark border-4 border-brand-dark">
              {/* Added fallback to generic avatar or instructions to place photo */}
              <img 
                src="/profile.jpg" 
                alt="Nikhil Kushwaha" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://ui-avatars.com/api/?name=Nikhil+Kushwaha&background=0B1120&color=ff003c&size=512"
                }}
              />
            </div>
            {/* Orbiting particles */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-brand-red/30"
            />
          </div>
        </motion.div>
        
      </div>
    </div>
  );
};

export default Home;
