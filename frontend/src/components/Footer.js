import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className="bg-gray-900/50 backdrop-blur-sm border-t border-purple-500/20 py-8 mt-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center">
          <motion.h3 
            className="text-2xl font-bold mb-4"
            animate={{
              backgroundPosition: ['0%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'linear'
            }}
            style={{
              background: 'linear-gradient(90deg, #a855f7, #ec4899, #8b5cf6, #a855f7)',
              backgroundSize: '200% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            PIXELVERSE
          </motion.h3>
          
          <div className="flex justify-center space-x-8 mb-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-2xl cursor-pointer"
            >
              🚀
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="text-2xl cursor-pointer"
            >
              🌌
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-2xl cursor-pointer"
            >
              ✨
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="text-2xl cursor-pointer"
            >
              🌟
            </motion.div>
          </div>
          
          <p className="text-gray-400 mb-4">
            Created with cosmic passion by <span className="text-purple-300 font-semibold">Anurag Pandey</span>, <span className="text-purple-300 font-semibold">Rohit Jadhav</span> & <span className="text-purple-300 font-semibold">Omkar Patil</span>
          </p>
          
          <p className="text-gray-500 text-sm">
            © {currentYear} PixelVerse • Exploring the Digital Cosmos • Made for PixxelHack Webathon 1.0
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
