import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';

const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {about.description}
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Education</h3>
                <p className="text-gray-600">{about.education}</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Career Goals</h3>
                <p className="text-gray-600">{about.careerGoals}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-8 rounded-lg"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Quick Facts</h3>
            <div className="space-y-4">
            
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Projects:</span>
                <span className="text-gray-600">3+ Completed</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Specialization:</span>
                <span className="text-gray-600">Frontend Development</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Availability:</span>
                <span className="text-green-600 font-medium">Open to Work</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
