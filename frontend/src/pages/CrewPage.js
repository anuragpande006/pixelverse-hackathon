import React from 'react';
import { motion } from 'framer-motion';
import TeamSection from '../components/TeamSection';

const CrewPage = ({ navigateToPage }) => {
  return (
    <div className="min-h-screen py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            👨‍🚀 Meet Our Cosmic Crew
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            The brilliant minds behind PixelVerse - united in our mission to explore the digital cosmos and create extraordinary experiences.
          </p> */}
        </motion.div>
        
        <TeamSection />
      </div>
    </div>
  );
};

export default CrewPage;
