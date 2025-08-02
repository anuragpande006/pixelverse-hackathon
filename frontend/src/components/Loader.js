import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [currentPhase, setCurrentPhase] = useState('initializing');
  const [showSkipButton, setShowSkipButton] = useState(false);
  const [floatingElements, setFloatingElements] = useState([]);
  const containerRef = useRef(null);

  // Generate floating cosmic elements
  useEffect(() => {
    const elements = [];
    for (let i = 0; i < 30; i++) {
      elements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        emoji: ['⭐', '✨', '🌟', '💫', '🔮', '🌠'][Math.floor(Math.random() * 6)],
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4
      });
    }
    setFloatingElements(elements);
  }, []);

  useEffect(() => {
    const skipTimer = setTimeout(() => {
      setShowSkipButton(true);
    }, 2000);

    const phases = [
      { phase: 'initializing', duration: 1200, endCount: 30 },
      { phase: 'loading', duration: 2200, endCount: 80 },
      { phase: 'launching', duration: 1800, endCount: 100 }
    ];

    let totalTime = 0;
    let currentCount = 0;

    phases.forEach((phaseData, index) => {
      setTimeout(() => {
        setCurrentPhase(phaseData.phase);
        
        const increment = (phaseData.endCount - currentCount) / (phaseData.duration / 40);
        const interval = setInterval(() => {
          currentCount += increment;
          setCount(Math.min(Math.floor(currentCount), phaseData.endCount));
          
          if (currentCount >= phaseData.endCount) {
            clearInterval(interval);
            if (index === phases.length - 1) {
              setTimeout(() => {
                setCurrentPhase('complete');
                setTimeout(onComplete, 1200);
              }, 600);
            }
          }
        }, 40);
      }, totalTime);
      
      totalTime += phaseData.duration;
    });

    return () => clearTimeout(skipTimer);
  }, [onComplete]);

  const getPhaseText = () => {
    switch (currentPhase) {
      case 'initializing': return 'INITIALIZING COSMIC SYSTEMS';
      case 'loading': return 'LOADING STELLAR DATABASE';
      case 'launching': return 'PREPARING WARP DRIVE';
      case 'complete': return 'WELCOME TO PIXELVERSE';
      default: return 'PREPARING COSMIC JOURNEY';
    }
  };

  const getPhaseIcon = () => {
    switch (currentPhase) {
      case 'initializing': return '🔧';
      case 'loading': return '📡';
      case 'launching': return '🚀';
      case 'complete': return '🌟';
      default: return '🌌';
    }
  };

  const handleSkip = () => {
    setCurrentPhase('complete');
    setCount(100);
    setTimeout(onComplete, 500);
  };

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 0.8,
        rotateX: 90
      }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {/* Ultra-Advanced Animated Background */}
      <div className="absolute inset-0">
        {/* Multi-layer animated gradient */}
        <motion.div 
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(ellipse at 20% 80%, rgba(120, 119, 198, 0.3) 0%, rgba(255, 77, 77, 0.2) 50%, rgba(0, 0, 0, 1) 100%)',
              'radial-gradient(ellipse at 80% 20%, rgba(255, 77, 77, 0.3) 0%, rgba(120, 119, 198, 0.2) 50%, rgba(0, 0, 0, 1) 100%)',
              'radial-gradient(ellipse at 20% 80%, rgba(120, 119, 198, 0.3) 0%, rgba(255, 77, 77, 0.2) 50%, rgba(0, 0, 0, 1) 100%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        {/* Animated Starfield with 3 layers */}
        {[...Array(3)].map((_, layer) => (
          <div key={layer} className="absolute inset-0">
            {[...Array(50 + layer * 30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-white rounded-full"
                style={{
                  width: (layer + 1) * 0.8 + Math.random() * 2 + 'px',
                  height: (layer + 1) * 0.8 + Math.random() * 2 + 'px',
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                }}
                animate={{
                  opacity: [0.2, 1, 0.2],
                  scale: [0.5, 1.5, 0.5],
                  x: [0, Math.random() * 20 - 10],
                  y: [0, Math.random() * 20 - 10],
                }}
                transition={{
                  duration: 3 + layer + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 8,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        ))}

        {/* Floating Cosmic Elements */}
        <div className="absolute inset-0">
          {floatingElements.map((element) => (
            <motion.div
              key={element.id}
              className="absolute text-2xl pointer-events-none"
              style={{
                left: element.x + '%',
                top: element.y + '%',
                fontSize: element.size * 4 + 'px'
              }}
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: element.duration,
                repeat: Infinity,
                delay: element.delay,
                ease: "easeInOut"
              }}
            >
              {element.emoji}
            </motion.div>
          ))}
        </div>

        {/* Enhanced Solar System */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Animated Sun with Pulsing Corona */}
          <motion.div className="relative">
            {/* Sun Corona */}
            <motion.div
              className="absolute w-32 h-32 rounded-full opacity-40"
              style={{
                background: 'radial-gradient(circle, rgba(255, 235, 59, 0.6) 0%, rgba(255, 152, 0, 0.3) 40%, transparent 70%)',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }}
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.4, 0.7, 0.4]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Main Sun */}
            <motion.div
              className="w-24 h-24 rounded-full relative"
              style={{
                background: 'radial-gradient(circle, #ffeb3b 0%, #ff9800 50%, #ff5722 100%)',
                boxShadow: '0 0 40px #ffeb3b, 0 0 80px #ff9800, 0 0 120px #ff5722'
              }}
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 360],
                boxShadow: [
                  '0 0 40px #ffeb3b, 0 0 80px #ff9800',
                  '0 0 60px #ffeb3b, 0 0 100px #ff9800, 0 0 140px #ff5722',
                  '0 0 40px #ffeb3b, 0 0 80px #ff9800'
                ]
              }}
              transition={{
                scale: { duration: 3, repeat: Infinity },
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                boxShadow: { duration: 5, repeat: Infinity }
              }}
            >
              {/* Sun surface animation */}
              <motion.div
                className="absolute inset-2 rounded-full opacity-60"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), transparent 50%)'
                }}
                animate={{
                  x: [0, 5, -5, 0],
                  y: [0, -3, 3, 0],
                  scale: [1, 1.2, 0.8, 1]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </motion.div>

          {/* Enhanced Orbiting Planets with Trails */}
          {[
            { size: 10, distance: 140, color: '#8c7853', duration: 10, name: 'mercury', trail: 0.3 },
            { size: 14, distance: 180, color: '#ff6b47', duration: 15, name: 'venus', trail: 0.4 },
            { size: 16, distance: 220, color: '#4fc3f7', duration: 20, name: 'earth', trail: 0.5 },
            { size: 12, distance: 260, color: '#e57373', duration: 25, name: 'mars', trail: 0.4 },
            { size: 28, distance: 340, color: '#ffb74d', duration: 35, name: 'jupiter', trail: 0.6 },
            { size: 24, distance: 400, color: '#fff176', duration: 40, name: 'saturn', trail: 0.6 }
          ].map((planet, index) => (
            <motion.div
              key={planet.name}
              className="absolute"
              style={{
                width: planet.distance * 2,
                height: planet.distance * 2,
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: planet.duration,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {/* Orbit Trail */}
              <motion.div
                className="absolute border rounded-full"
                style={{
                  width: '100%',
                  height: '100%',
                  borderColor: `${planet.color}${Math.floor(planet.trail * 255).toString(16)}`,
                  borderWidth: '1px'
                }}
                animate={{
                  opacity: [0.2, 0.6, 0.2]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity
                }}
              />
              
              {/* Planet with enhanced effects */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  width: planet.size,
                  height: planet.size,
                  background: `radial-gradient(circle at 30% 30%, ${planet.color}, ${planet.color}aa)`,
                  top: -planet.size / 2,
                  left: '50%',
                  marginLeft: -planet.size / 2,
                  boxShadow: `0 0 ${planet.size * 2}px ${planet.color}60, inset -2px -2px 4px rgba(0,0,0,0.3)`
                }}
                animate={{
                  scale: [0.9, 1.1, 0.9],
                  boxShadow: [
                    `0 0 ${planet.size}px ${planet.color}40`,
                    `0 0 ${planet.size * 3}px ${planet.color}80`,
                    `0 0 ${planet.size}px ${planet.color}40`
                  ]
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Planet atmosphere */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4), transparent 60%)`
                  }}
                  animate={{
                    opacity: [0.3, 0.7, 0.3],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Animated Nebula Clouds */}
        <div className="absolute inset-0 opacity-30">
          {[
            { size: 400, color: 'rgba(168, 85, 247, 0.4)', x: 10, y: 20 },
            { size: 300, color: 'rgba(236, 72, 153, 0.3)', x: 70, y: 60 },
            { size: 350, color: 'rgba(59, 130, 246, 0.3)', x: 30, y: 80 }
          ].map((nebula, index) => (
            <motion.div
              key={index}
              className="absolute rounded-full"
              style={{
                width: nebula.size,
                height: nebula.size,
                background: `radial-gradient(circle, ${nebula.color} 0%, transparent 70%)`,
                left: nebula.x + '%',
                top: nebula.y + '%',
                transform: 'translate(-50%, -50%)'
              }}
              animate={{
                scale: [0.8, 1.5, 0.8],
                opacity: [0.2, 0.6, 0.2],
                x: [-20, 20, -20],
                y: [-10, 10, -10]
              }}
              transition={{
                duration: 12 + index * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 2
              }}
            />
          ))}
        </div>

        {/* Shooting Stars */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                boxShadow: '0 0 6px #fff, 0 0 12px #8b5cf6'
              }}
              animate={{
                x: [0, -200],
                y: [0, 100],
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 3 + Math.random() * 5,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content with Advanced Animations */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-2xl mx-auto">
          
          {/* Animated Phase Icon with 3D Effects */}
          <motion.div
            className="relative mb-8"
            key={currentPhase}
            initial={{ 
              scale: 0, 
              rotate: -180,
              y: 50,
              opacity: 0
            }}
            animate={{ 
              scale: 1, 
              rotate: 0,
              y: 0,
              opacity: 1
            }}
            transition={{ 
              duration: 0.8, 
              type: "spring", 
              stiffness: 200,
              damping: 15
            }}
          >
            <motion.div
              className="text-9xl relative"
              animate={{
                y: [-5, 5, -5],
                rotateY: [0, 10, -10, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.8))',
                transformStyle: 'preserve-3d'
              }}
            >
              {getPhaseIcon()}
              
              {/* Icon glow effect */}
              <motion.div
                className="absolute inset-0 text-9xl opacity-50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  filter: 'blur(10px)',
                  color: '#8b5cf6'
                }}
              >
                {getPhaseIcon()}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Enhanced 3D Progress Ring */}
          <motion.div 
            className="relative mb-8"
            animate={{
              rotateX: [0, 5, 0, -5, 0],
              rotateY: [0, 2, 0, -2, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <svg className="w-56 h-56 mx-auto" viewBox="0 0 100 100">
              {/* Outer glow ring */}
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="rgba(139, 92, 246, 0.1)"
                strokeWidth="1"
              />
              
              {/* Background ring */}
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="rgba(139, 92, 246, 0.2)"
                strokeWidth="6"
              />
              
              {/* Animated progress ring */}
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="url(#enhancedGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 42}`}
                strokeDashoffset={`${2 * Math.PI * 42 * (1 - count / 100)}`}
                transform="rotate(-90 50 50)"
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.8))'
                }}
              />
              
              {/* Inner pulse ring */}
              <motion.circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="rgba(236, 72, 153, 0.4)"
                strokeWidth="2"
                animate={{
                  r: [36, 40, 36],
                  opacity: [0.2, 0.6, 0.2]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <defs>
                <linearGradient id="enhancedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6">
                    <animate attributeName="stop-color" 
                      values="#8b5cf6;#ec4899;#3b82f6;#8b5cf6" 
                      dur="4s" 
                      repeatCount="indefinite"/>
                  </stop>
                  <stop offset="50%" stopColor="#ec4899">
                    <animate attributeName="stop-color" 
                      values="#ec4899;#3b82f6;#8b5cf6;#ec4899" 
                      dur="4s" 
                      repeatCount="indefinite"/>
                  </stop>
                  <stop offset="100%" stopColor="#3b82f6">
                    <animate attributeName="stop-color" 
                      values="#3b82f6;#8b5cf6;#ec4899;#3b82f6" 
                      dur="4s" 
                      repeatCount="indefinite"/>
                  </stop>
                </linearGradient>
              </defs>
            </svg>
            
            {/* 3D Count Display */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="relative"
                key={Math.floor(count / 10)}
                initial={{ scale: 0.8, opacity: 0.8, z: 0 }}
                animate={{ scale: 1, opacity: 1, z: 10 }}
                transition={{ 
                  duration: 0.2, 
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  className="text-7xl font-black text-white relative"
                  animate={{
                    rotateX: [0, 2, 0, -2, 0],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    textShadow: '0 0 30px rgba(139, 92, 246, 0.8), 0 0 60px rgba(139, 92, 246, 0.4)',
                    transform: 'translateZ(20px)'
                  }}
                >
                  {count}%
                </motion.div>
                
                {/* 3D text shadow layers */}
                <motion.div
                  className="absolute inset-0 text-7xl font-black opacity-30"
                  style={{
                    color: '#8b5cf6',
                    transform: 'translateZ(-10px) translateX(2px) translateY(2px)',
                    filter: 'blur(2px)'
                  }}
                  animate={{
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  {count}%
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Animated Phase Text with Typewriter Effect */}
          <motion.div
            className="mb-6"
            key={currentPhase}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h1
              className="text-4xl md:text-5xl font-black tracking-wider mb-2"
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #ec4899, #3b82f6, #8b5cf6)',
                backgroundSize: '300% 300%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 0 40px rgba(139, 92, 246, 0.5)'
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {getPhaseText()}
            </motion.h1>
            
            {/* Animated underline */}
            <motion.div
              className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto"
              initial={{ width: 0 }}
              animate={{ width: '80%' }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </motion.div>

          {/* Enhanced Subtitle with Particle Effects */}
          <motion.div
            className="relative mb-12"
            animate={{
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <p className="text-xl md:text-2xl text-purple-300 leading-relaxed font-medium">
              Your cosmic journey through the digital universe is about to begin...
            </p>
            
            {/* Floating particles around text */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`
                }}
                animate={{
                  y: [-10, 10, -10],
                  x: [-5, 5, -5],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 3
                }}
              />
            ))}
          </motion.div>

          {/* Enhanced Interactive Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            
            {/* Ultra-Animated Skip Button */}
            <AnimatePresence>
              {showSkipButton && (
                <motion.div
                  initial={{ 
                    opacity: 0, 
                    scale: 0.5, 
                    y: 50,
                    rotateX: -90
                  }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    rotateX: 0
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 0.5,
                    rotateX: 90
                  }}
                  transition={{
                    duration: 0.8,
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.button
                    onClick={handleSkip}
                    className="group relative overflow-hidden px-10 py-5 rounded-full font-bold text-xl text-white border-2 border-purple-400/50"
                    style={{
                      background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.8), rgba(236, 72, 153, 0.8))',
                      backdropFilter: 'blur(20px)',
                      boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3)'
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      rotateX: 5,
                      boxShadow: "0 20px 40px rgba(139, 92, 246, 0.4)",
                      borderColor: "rgba(139, 92, 246, 0.8)"
                    }}
                    whileTap={{ scale: 0.95, rotateX: -5 }}
                    animate={{
                      boxShadow: [
                        "0 8px 32px rgba(139, 92, 246, 0.3)",
                        "0 12px 40px rgba(236, 72, 153, 0.4)",
                        "0 8px 32px rgba(139, 92, 246, 0.3)"
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <span className="relative z-10 flex items-center space-x-3">
                      <motion.span
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        ⚡
                      </motion.span>
                      <span>SKIP TO LAUNCH</span>
                    </span>
                    
                    {/* Multiple animated overlays */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3
                      }}
                    />
                    
                    <motion.div
                      className="absolute inset-0 border-2 border-purple-400/60 rounded-full"
                      animate={{ 
                        rotate: 360,
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ 
                        rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity }
                      }}
                    />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Enhanced Explore Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.button
                onClick={() => alert('🌌 Exploring cosmic dimensions... Stay tuned for more adventures!')}
                className="group relative overflow-hidden px-10 py-5 rounded-full font-bold text-xl text-purple-300 border-2 border-purple-400/40 bg-transparent backdrop-blur-sm"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  borderColor: "rgba(139, 92, 246, 0.8)",
                  backgroundColor: "rgba(139, 92, 246, 0.1)",
                  textShadow: "0 0 20px rgba(139, 92, 246, 0.8)"
                }}
                whileTap={{ scale: 0.95, rotateY: -5 }}
                animate={{
                  borderColor: [
                    "rgba(139, 92, 246, 0.4)",
                    "rgba(236, 72, 153, 0.6)",
                    "rgba(59, 130, 246, 0.5)",
                    "rgba(139, 92, 246, 0.4)"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <span className="relative z-10 flex items-center space-x-3">
                  <motion.span
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    🌌
                  </motion.span>
                  <span>EXPLORE UNIVERSE</span>
                </span>
                
                {/* Orbiting border effect */}
                <motion.div
                  className="absolute inset-0 border-2 border-purple-400/30 rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                
                <motion.div
                  className="absolute inset-2 border border-pink-400/30 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
              </motion.button>
            </motion.div>
          </div>

          {/* Enhanced Loading Status with Animations */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <motion.div
              className="flex justify-center space-x-6 mb-4"
              animate={{
                scale: [1, 1.02, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {['🚀 React Powered', '⚡ Lightning Fast', '🎨 Cosmic Design', '✨ AI Enhanced'].map((item, index) => (
                <motion.span
                  key={item}
                  className="text-sm text-purple-400 font-medium"
                  animate={{
                    opacity: [0.6, 1, 0.6],
                    y: [0, -2, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>
            
            <motion.p
              className="text-xs text-gray-500 font-medium"
              animate={{
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              💡 <strong>Cosmic Tip:</strong> While you wait, feel the energy of infinite digital possibilities
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Enhanced CSS Animations */}
      <style jsx>{`
        @keyframes cosmicShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes gradientText {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes float3d {
          0%, 100% { transform: translateY(0px) rotateX(0deg) rotateY(0deg); }
          33% { transform: translateY(-10px) rotateX(5deg) rotateY(2deg); }
          66% { transform: translateY(5px) rotateX(-3deg) rotateY(-2deg); }
        }
      `}</style>
    </motion.div>
  );
};

export default Loader;
