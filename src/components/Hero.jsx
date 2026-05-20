import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaServer, FaDatabase, FaPhone } from 'react-icons/fa';
import { HiChevronDown } from 'react-icons/hi';
import profileImage from '../assets/hero.png';

const Hero = () => {
  const stats = [
    { value: '1+', label: 'Years Experience' },
    { value: '6+', label: 'Projects Completed' },
    { value: '100%', label: 'User Focused' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-block">
              <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold">
                Full Stack Developer
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Hi, I'm{' '}
              <span className="gradient-text">
                Abhishek Pavithran
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              I build full-stack web apps that are fast, reliable, and a pleasure to use.
              Think: React on the frontend, Node.js + MongoDB on the backend, and a whole lot of care in between.
            </p>

            <p className="text-gray-600">
              I've worked with JWT auth, MVC design, and Agile teams. My engineering roots keep me curious, and I'm constantly levelling up
              in backend and cloud development. Most of all, I believe great code creates great experiences.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* Social & Contact Links */}
            <div className="flex gap-4 pt-4 flex-wrap">
              <a href="https://github.com/abhishekpavithran" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors">
                <FaGithub className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/abhishekpavithran" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors">
                <FaLinkedin className="w-6 h-6" />
              </a>
              <a href="mailto:abhishekpavi6@gmail.com" className="text-gray-600 hover:text-primary transition-colors">
                <FaEnvelope className="w-6 h-6" />
              </a>
              <a href="tel:+917356629346" className="text-gray-600 hover:text-primary transition-colors">
                <FaPhone className="w-6 h-6" />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10">
              <div className="aspect-square rounded-full overflow-hidden shadow-2xl">
                <img
                  src={profileImage}
                  alt="Abhishek Pavithran"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute top-10 -right-10 w-72 h-72 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-10 -left-10 w-64 h-64 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <a href="#projects" className="flex flex-col items-center text-gray-400 hover:text-primary transition-colors">
            <span className="text-sm mb-2">Scroll Down</span>
            <HiChevronDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;