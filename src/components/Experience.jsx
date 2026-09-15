import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaLaptopCode } from 'react-icons/fa';

const Experience = () => {
  const timeline = [
    {
      icon: FaBriefcase,
      title: 'MERN Stack Developer Intern',
      org: 'Trackpi Pvt Ltd, Ernakulam, Kerala',
      period: 'Dec 2024 – Mar 2025',
      points: [
        'Developed and maintained RESTful APIs with Node.js and Express.js for user and admin modules, following MVC architecture and clean coding standards.',
        'Built responsive React.js interfaces integrated with backend services and MongoDB databases.',
        'Implemented JWT-based authentication and Role-Based Access Control (RBAC) for secure application access.',
        'Tested APIs with Postman, debugged issues, and collaborated with developers using Git and Agile methodologies.',
      ],
    },
    {
      icon: FaGraduationCap,
      title: 'MEAN/MERN Full Stack Development Program',
      org: 'Luminar Technolab, Calicut, Kerala',
      period: 'May 2024 – Dec 2024',
      points: [
        'Completed intensive hands-on training in Angular, React.js, Node.js, Express.js, MongoDB, JavaScript, and TypeScript.',
        'Built full-stack web applications through practical assignments and projects, following MVC architecture.',
        'Gained experience with Git, GitHub, Postman, database design, API integration, and Agile development practices.',
      ],
    },
    {
      icon: FaLaptopCode,
      title: 'Freelance / Independent Projects',
      org: 'Self-directed',
      period: '2021 – 2024',
      points: [
        'Took on short-term freelance and contract assignments, gaining exposure to client requirements, problem-solving, and self-driven work.',
        'Independently explored programming and technology, which informed the decision to pursue formal full-stack development training in 2024.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-wider text-gray-400">My Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-12 h-0.5 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-gray-200 hidden sm:block"></div>

          <div className="space-y-10">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative sm:pl-16"
              >
                <div className="hidden sm:flex absolute left-0 top-0 w-12 h-12 bg-white border-2 border-primary/20 rounded-full items-center justify-center shadow-sm">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                    <span className="text-xs font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-primary font-medium mb-3">{item.org}</p>
                  <ul className="space-y-1.5">
                    {item.points.map((point, i) => (
                      <li key={i} className="text-sm text-gray-600 leading-relaxed flex gap-2">
                        <span className="text-accent mt-1.5 flex-shrink-0">&bull;</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
