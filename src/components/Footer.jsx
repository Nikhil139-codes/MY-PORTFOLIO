import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="glassmorphism border-t border-white/10 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-400 text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} Nikhil Kushwaha. All rights reserved.
        </div>
        
        <div className="flex space-x-6">
          <a
            href="https://github.com/Nikhil139-codes"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-red transition-colors"
          >
            <span className="sr-only">GitHub</span>
            <FaGithub className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/nikhil-kushwaha-41240032a"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-red transition-colors"
          >
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:kushwahanikhil431@gmail.com"
            className="text-gray-400 hover:text-brand-red transition-colors"
          >
            <span className="sr-only">Email</span>
            <FaEnvelope className="h-6 w-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
