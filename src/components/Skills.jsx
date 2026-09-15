import React from 'react';
import { motion } from 'framer-motion';
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaBootstrap,
  FaAngular,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaServer,
  FaTools,
  FaShieldAlt,
  FaJava,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostman,
  SiTypescript,
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: FaReact, color: '#61DAFB' },
        { name: 'Angular', icon: FaAngular, color: '#DD0031' },
        { name: 'JavaScript (ES6+)', icon: FaJs, color: '#F7DF1E' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
        { name: 'HTML5 / CSS3', icon: FaHtml5, color: '#E34F26' },
        { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
        { name: 'Express.js', icon: SiExpress, color: '#000000' },
        { name: 'Java / Spring Boot', icon: FaJava, color: '#E76F00' },
        { name: 'JWT Auth', icon: FaShieldAlt, color: '#000000' },
        { name: 'RESTful APIs', icon: FaServer, color: '#6B7280' },
        { name: 'MVC Architecture', icon: FaTools, color: '#6B7280' },
      ],
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'Mongoose', icon: SiMongodb, color: '#880000' },
        { name: 'Git & GitHub', icon: FaGitAlt, color: '#F05032' },
        { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
        { name: 'Agile / Scrum', icon: null, color: '' },
      ],
    },
  ];

  const renderIcon = (Icon, color, name) => {
    if (Icon) {
      return <Icon className="w-4 h-4" style={{ color }} />;
    }
    return (
      <span className="text-xs font-medium text-gray-400">
        {name.charAt(0)}
      </span>
    );
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white">
      {/* Background decoration – matches Hero and About exactly */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm uppercase tracking-wider text-gray-400">What I Use</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-12 h-0.5 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto mt-5">
            Technologies and tools I work with to build modern, scalable web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold text-primary mb-5 pb-2 border-b border-gray-100">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full text-sm text-gray-700 hover:bg-gray-100 transition-colors hover:shadow-sm"
                  >
                    {renderIcon(skill.icon, skill.color, skill.name)}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 text-gray-400 text-sm">
          <p>➕ Always learning, refining, and staying curious.</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;