import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import RippleButton from '../components/RippleButton';

const HomePage = ({ navigateToPage }) => {
  const particlesRef = useRef(null);

  useEffect(() => {
    const createParticles = () => {
      if (particlesRef.current) {
        for (let i = 0; i < 50; i++) {
          const particle = document.createElement('div');
          particle.className = 'particle';
          particle.style.left = `${Math.random() * 100}%`;
          particle.style.animationDelay = `${Math.random() * 6}s`;
          particle.style.animationDuration = `${6 + Math.random() * 4}s`;
          particlesRef.current.appendChild(particle);
        }
      }
    };

    createParticles();
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Particle Background */}
      <div ref={particlesRef} className="particles" />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="max-w-7xl mx-auto text-center">
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 1.2, 
              delay: 0.2,
              type: "spring",
              stiffness: 100
            }}
            className="mb-8"
          >
            <h1 className="text-8xl md:text-9xl font-black mb-8 leading-none">
              <span className="text-gradient block">PIXEL</span>
              <span className="text-gradient block">VERSE</span>
            </h1>
          </motion.div>

          {/* 3D Floating Subtitle */}
          <motion.div
            className="relative mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <motion.div
              className="text-3xl md:text-4xl font-bold text-purple-300"
              animate={{
                rotateX: [0, 5, 0],
                rotateY: [0, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                transformStyle: "preserve-3d",
                textShadow: "0 0 30px rgba(139, 92, 246, 0.8)"
              }}
            >
              THE COSMIC DIGITAL ODYSSEY AWAITS
            </motion.div>
          </motion.div>

          {/* Interactive CTA Buttons */}
          <motion.div
            className="flex flex-col md:flex-row gap-8 justify-center items-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <RippleButton
                onClick={() => navigateToPage('missions')}
                className="cosmic-button text-xl px-12 py-5"
              >
                🚀 LAUNCH MISSIONS
              </RippleButton>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <RippleButton
                onClick={() => navigateToPage('crew')}
                className="bg-transparent border-2 border-purple-400 px-12 py-5 rounded-full font-bold text-xl text-purple-300 hover:bg-purple-400/20 transition-all duration-300"
              >
                👨‍🚀 MEET THE CREW
              </RippleButton>
            </motion.div>
          </motion.div>

          {/* Advanced Feature Showcase */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
          >
            {[
              {
                icon: '🌌',
                title: 'COSMIC DESIGN',
                subtitle: 'Next-Gen Aesthetics',
                description: 'Revolutionary user interfaces that transcend digital boundaries'
              },
              {
                icon: '⚡',
                title: 'LIGHTNING FAST',
                subtitle: 'Optimized Performance',
                description: 'Cutting-edge technology stack for maximum efficiency'
              },
              {
                icon: '🎯',
                title: 'PRECISION BUILT',
                subtitle: 'Attention to Detail',
                description: 'Every pixel crafted with cosmic precision and care'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="cosmic-card group cursor-pointer"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.2 + index * 0.2 }}
                whileHover={{ y: -20, scale: 1.05 }}
              >
                <motion.div
                  className="text-6xl mb-6 filter drop-shadow-lg"
                  animate={{ 
                    rotateY: [0, 360],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {feature.icon}
                </motion.div>
                
                <h3 className="text-2xl font-black text-white mb-2 group-hover:text-gradient transition-all">
                  {feature.title}
                </h3>
                
                <p className="text-purple-400 font-semibold mb-4 uppercase tracking-wider text-sm">
                  {feature.subtitle}
                </p>
                
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Advanced Stats Section */}
      <motion.section
        className="py-24 bg-black/50 backdrop-blur-xl border-y border-purple-500/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { number: '100+', label: 'COSMIC PROJECTS', icon: '🚀' },
              { number: '3', label: 'EXPERT CREW', icon: '👨‍🚀' },
              { number: '99.9%', label: 'UPTIME GUARANTEE', icon: '⚡' },
              { number: '∞', label: 'INFINITE POSSIBILITIES', icon: '✨' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="group"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl mb-3 group-hover:animate-bounce">
                  {stat.icon}
                </div>
                <div className="text-5xl font-black text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-purple-300 font-bold tracking-wider text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;
