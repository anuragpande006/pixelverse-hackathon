import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from '../pages/HomePage';
import MissionsPage from '../pages/MissionsPage';
import CrewPage from '../pages/CrewPage';
import ConstellationsPage from '../pages/ConstellationsPage';
import ContactPage from '../pages/ContactPage';

const PageRouter = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(false);

  const pages = {
    home: HomePage,
    missions: MissionsPage,
    crew: CrewPage,
    constellations: ConstellationsPage,
    contact: ContactPage
  };

  const navigateToPage = (pageName) => {
    if (pageName !== currentPage) {
      setIsLoading(true);
      setTimeout(() => {
        setCurrentPage(pageName);
        setIsLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 500);
    }
  };

  // Advanced page transition variants
  const pageVariants = {
    initial: { 
      opacity: 0, 
      x: 300, 
      scale: 0.9,
      rotateY: -15
    },
    in: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      rotateY: 0
    },
    out: { 
      opacity: 0, 
      x: -300, 
      scale: 0.9,
      rotateY: 15
    }
  };

  const pageTransition = {
    type: 'tween',
    ease: [0.4, 0, 0.2, 1],
    duration: 0.8
  };

  const CurrentPageComponent = pages[currentPage];

  return (
    <div className="relative min-h-screen">
      {/* Advanced Page Transition Loader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(0,0,0,0.9), rgba(75, 29, 149, 0.8))',
              backdropFilter: 'blur(20px)'
            }}
          >
            <div className="text-center">
              {/* Advanced Loader */}
              <motion.div
                className="relative mb-8"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-20 h-20 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                <motion.div
                  className="absolute inset-0 w-20 h-20 border-4 border-pink-500/30 border-b-pink-500 rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
              
              <motion.p
                className="text-2xl font-bold text-gradient"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Loading Cosmic Data...
              </motion.p>
              
              <motion.div
                className="mt-4 flex justify-center space-x-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 bg-purple-500 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ultra-Advanced Navigation */}
      <motion.nav
        className="cosmic-nav fixed top-0 left-0 right-0 z-40"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-24">
            {/* Animated Logo */}
            <motion.div 
              className="flex items-center space-x-4 cursor-pointer group"
              onClick={() => navigateToPage('home')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div 
                className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/40"
                animate={{ 
                  boxShadow: [
                    "0 0 20px rgba(139, 92, 246, 0.4)",
                    "0 0 30px rgba(236, 72, 153, 0.6)",
                    "0 0 20px rgba(139, 92, 246, 0.4)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <motion.span 
                  className="text-2xl"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  🚀
                </motion.span>
              </motion.div>
              
              <div className="flex flex-col">
                <span className="text-2xl font-black text-gradient group-hover:scale-105 transition-transform">
                  PIXELVERSE
                </span>
                <span className="text-xs text-purple-400 font-medium tracking-wider">
                  DIGITAL COSMOS
                </span>
              </div>
            </motion.div>

            {/* Advanced Navigation Items */}
            <div className="hidden md:flex space-x-2">
              {[
                { id: 'home', label: 'Launchpad', icon: '🏠' },
                { id: 'missions', label: 'Missions', icon: '🌟' },
                { id: 'crew', label: 'Crew', icon: '👨‍🚀' },
                { id: 'constellations', label: 'Tech', icon: '✨' },
                { id: 'contact', label: 'Signal', icon: '📡' }
              ].map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => navigateToPage(item.id)}
                  className={`nav-item flex items-center space-x-3 px-6 py-3 rounded-2xl font-bold transition-all duration-300 ${
                    currentPage === item.id
                      ? 'text-white shadow-lg shadow-purple-500/40'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.span 
                    className="text-xl"
                    animate={currentPage === item.id ? { 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.2, 1] 
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {item.icon}
                  </motion.span>
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <motion.button
              className="md:hidden relative w-12 h-12 flex flex-col items-center justify-center space-y-1 rounded-xl bg-purple-600/20 border border-purple-500/30"
              whileTap={{ scale: 0.9 }}
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-6 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"
                  animate={{ scaleX: [1, 0.8, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Enhanced Page Content with 3D Perspective */}
      <div 
        className="pt-24 min-h-screen"
        style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1f3a 25%, #4c1d95 50%, #7c3aed 75%, #0f0f23 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite'
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen"
            style={{ transformStyle: "preserve-3d" }}
          >
            <CurrentPageComponent navigateToPage={navigateToPage} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PageRouter;
