import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `${formData.message}\n\nSender Email: ${formData.email}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=kushwahanikhil431@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Get In Touch</h2>
        <div className="w-24 h-1 bg-brand-red mx-auto rounded-full glow-box"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">
            I'm currently looking for new opportunities in Full Stack Development.
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology. Feel free to reach out!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="mailto:kushwahanikhil431@gmail.com" className="glassmorphism p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:border-brand-red/50 transition-colors group">
              <FaEnvelope className="text-3xl text-gray-400 group-hover:text-brand-red mb-3 transition-colors" />
              <span className="text-white font-medium">Email</span>
              <span className="text-sm text-gray-400 mt-1">kushwahanikhil431@gmail.com</span>
            </a>

            <div className="glassmorphism p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:border-brand-red/50 transition-colors group">
              <FaMapMarkerAlt className="text-3xl text-gray-400 group-hover:text-brand-red mb-3 transition-colors" />
              <span className="text-white font-medium">Location</span>
              <span className="text-sm text-gray-400 mt-1">Bhopal, MP, India</span>
            </div>

            <a href="https://www.linkedin.com/in/nikhil-kushwaha-41240032a" target="_blank" rel="noopener noreferrer" className="glassmorphism p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:border-brand-red/50 transition-colors group">
              <FaLinkedin className="text-3xl text-gray-400 group-hover:text-brand-red mb-3 transition-colors" />
              <span className="text-white font-medium">LinkedIn</span>
              <span className="text-sm text-gray-400 mt-1">Connect with me</span>
            </a>

            <a href="https://github.com/Nikhil139-codes" target="_blank" rel="noopener noreferrer" className="glassmorphism p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:border-brand-red/50 transition-colors group">
              <FaGithub className="text-3xl text-gray-400 group-hover:text-brand-red mb-3 transition-colors" />
              <span className="text-white font-medium">GitHub</span>
              <span className="text-sm text-gray-400 mt-1">View my repos</span>
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <form onSubmit={handleSubmit} className="glassmorphism p-8 rounded-2xl space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
              <textarea 
                id="message" 
                rows="4" 
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors resize-none"
                placeholder="Hello Nikhil, I'd like to talk about..."
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full py-4 rounded-lg bg-brand-red text-white font-bold text-lg hover:bg-brand-crimson transition-all glow-box flex items-center justify-center gap-2"
            >
              <FaPaperPlane /> Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;
