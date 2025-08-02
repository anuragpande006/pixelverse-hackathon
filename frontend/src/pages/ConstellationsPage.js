import React from 'react';
import { motion } from 'framer-motion';
import InfiniteMarquee from '../components/InfiniteMarquee';

const ConstellationsPage = ({ navigateToPage }) => {
  return (
    <div className="min-h-screen py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            ✨ Constellations
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore the technologies powering our cosmic journey across the digital universe. 
            Our constellation of skills and expertise illuminates the path to innovation.
          </p>
        </motion.div>
        
        <div className="mb-16">
          <InfiniteMarquee />
        </div>

        <motion.div
          className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-2xl p-12 border border-purple-500/20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Powered by Innovation
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Our technology constellation represents years of experience and continuous learning. 
            We stay at the forefront of digital innovation to deliver exceptional results.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ConstellationsPage;
