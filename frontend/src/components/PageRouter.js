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
      }, 300);
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: 100, scale: 0.95 },
    in: { opacity: 1, x: 0, scale: 1 },
    out: { opacity: 0, x: -100, scale: 0.95 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.6
  };

  const CurrentPageComponent = pages[currentPage];

  return (
    <div className="relative min-h-screen">
      {/* Page Transition Loader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full mx-auto mb-4"
              />
              <p className="text-purple-300 font-medium">Loading cosmic data...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Professional Navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-xl border-b border-purple-500/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => navigateToPage('home')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl">🚀</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                PIXELVERSE
              </span>
            </motion.div>

            {/* Navigation Items */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'home', label: 'Launchpad', icon: '🏠' },
                { id: 'missions', label: 'Missions', icon: '🌟' },
                { id: 'crew', label: 'Crew', icon: '👨‍🚀' },
                { id: 'constellations', label: 'Constellations', icon: '✨' },
                { id: 'contact', label: 'Signal Earth', icon: '📡' }
              ].map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => navigateToPage(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-purple-600/40 to-pink-600/40 text-white shadow-lg shadow-purple-500/25'
                      : 'text-gray-300 hover:text-white hover:bg-purple-600/20'
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden text-white text-2xl p-2 rounded-lg hover:bg-purple-600/20"
              whileTap={{ scale: 0.9 }}
            >
              ☰
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Page Content */}
      <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen"
          >
            <CurrentPageComponent navigateToPage={navigateToPage} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PageRouter;
