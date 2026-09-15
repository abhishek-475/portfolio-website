import React from 'react';
import { FaCode, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaCode className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold gradient-text">Portfolio.</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Building exceptional digital experiences with modern web technologies.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-primary transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-primary transition-colors text-sm">About</a></li>
              <li><a href="#skills" className="text-gray-400 hover:text-primary transition-colors text-sm">Skills</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-primary transition-colors text-sm">Projects</a></li>
              <li><a href="#experience" className="text-gray-400 hover:text-primary transition-colors text-sm">Experience</a></li>
              <li><a href="#github" className="text-gray-400 hover:text-primary transition-colors text-sm">GitHub</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex flex-col gap-3">
              <a 
                href="https://github.com/abhishek-475" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 text-sm"
              >
                <FaGithub className="w-4 h-4" /> GitHub
              </a>
              <a 
                href="https://linkedin.com/in/abhishekpavithran" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 text-sm"
              >
                <FaLinkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a 
                href="mailto:abhishekpavi6@gmail.com" 
                className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 text-sm"
              >
                <FaEnvelope className="w-4 h-4" /> Email
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            By Abhishek Pavithran © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;