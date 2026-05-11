import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaLightbulb, FaRocket, FaUserFriends } from 'react-icons/fa';

const About = () => {
  const philosophies = [
    {
      icon: FaHeart,
      title: "User-First Approach",
      description: "Building experiences people actually enjoy using"
    },
    {
      icon: FaLightbulb,
      title: "Thoughtful Engineering",
      description: "Simple on the surface, robust behind the scenes"
    },
    {
      icon: FaRocket,
      title: "Scalable Solutions",
      description: "Fast, scalable applications that grow with users"
    },
    {
      icon: FaUserFriends,
      title: "Real Impact",
      description: "Creating products that make a difference"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="section-title">
            My <span className="gradient-text">Philosophy</span>
          </h2>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              I'm a Full Stack Developer who loves building web applications that actually work well for people 
              from clean, responsive interfaces to reliable backends and databases.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              I'm comfortable with the MERN and MEAN stacks, MVC design, JWT auth, and Agile workflows.
              I came into development through focused training and a hands on internship, so I bring both
              structured learning and real world problem solving plus an engineering degree that taught me
              how to think systematically.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              To me, coding isn't just about writing logic. It's about turning ideas into experiences that
              people truly enjoy using. I stay curious, keep learning, and aim to build things that make a
              positive difference.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {philosophies.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;