import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { portfolioData } from '../data';

const Header = () => {
  const { personal, social } = portfolioData;

  return (
    <motion.header 
      className="min-h-screen bg-white flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
          className="mb-8"
        >
          <img
            src={personal.profileImage}
            alt={personal.name}
            className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg object-cover object-top border-4 border-gray-200"
          />
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
        >
          {personal.name}
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-600 mb-8 font-medium"
        >
          {personal.tagline}
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
        >
          <a
            href={personal.resume}
            download
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <FaDownload />
            Download Resume
          </a>
          
          <div className="flex gap-4">
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 text-2xl transition-colors"
            >
              <FaLinkedin />
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 hover:text-gray-600 text-2xl transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href={social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-600 text-2xl transition-colors"
            >
              <FaTwitter />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-gray-600"
        >
          <p>{personal.location}</p>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
