import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import axios from 'axios';

const GitHubRepos = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalRepos, setTotalRepos] = useState(0);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await axios.get('https://api.github.com/users/abhishek-475/repos?sort=updated&per_page=6');
        const reposData = response.data;
        setRepos(reposData);
        setTotalRepos(reposData.length);
      } catch (error) {
        console.error('Error fetching repos:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  if (loading) {
    return (
      <section id="github" className="py-20">
        <div className="container-custom">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-gray-600">Loading GitHub repositories...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="github" className="py-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            GitHub <span className="gradient-text">Repositories</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Check out my open-source contributions and personal projects on GitHub.
          </p>
        </motion.div>

        {/* Simple repo count card (no stars/forks) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-center text-white w-64">
            <FaGithub className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-3xl font-bold">{totalRepos}</div>
            <div className="text-sm text-gray-400">Public Repositories</div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-primary hover:text-secondary">
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    {repo.name}
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </a>
                </h3>
                {/* Date removed */}
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {repo.description || 'No description available'}
              </p>

              {repo.language && (
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-primary"></span>
                  <span className="text-sm text-gray-600">{repo.language}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/abhishek-475"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <FaGithub className="w-5 h-5" />
            View All GitHub Repositories
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubRepos;