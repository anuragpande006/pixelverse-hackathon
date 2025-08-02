import React, { useState } from 'react';
import { motion } from 'framer-motion';
import RippleButton from '../components/RippleButton';

const MissionsPage = ({ navigateToPage }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredMission, setHoveredMission] = useState(null);

  const categories = [
    { id: 'all', name: 'All Missions', icon: '🌟' },
    { id: 'active', name: 'Active', icon: '🚀' },
    { id: 'completed', name: 'Completed', icon: '✅' },
    { id: 'research', name: 'Research', icon: '🔬' }
  ];

  const missions = [
    {
      id: 1,
      title: "Cosmic Web Design",
      category: 'active',
      description: "Revolutionary user interface designs that transcend traditional web boundaries using advanced React patterns and cosmic aesthetics.",
      longDescription: "This mission focuses on creating next-generation web experiences that combine cutting-edge design principles with advanced React development. We're pioneering new approaches to user interaction and visual storytelling.",
      tech: ["React", "TypeScript", "Framer Motion", "Tailwind CSS"],
      status: "Active Mission",
      progress: 85,
      image: "🌌",
      team: ["Anurag Pandey", "Rohit Jadhav"],
      timeline: "Q2 2025",
      difficulty: "Expert"
    },
    {
      id: 2,
      title: "AI Nebula Project",
      category: 'research',
      description: "Advanced machine learning algorithms designed for space exploration and intelligent cosmic data analysis systems.",
      longDescription: "Developing sophisticated AI models that can process and analyze vast amounts of cosmic data. This project aims to revolutionize how we understand and interact with space-based information systems.",
      tech: ["Python", "TensorFlow", "PyTorch", "Computer Vision"],
      status: "Research Phase",
      progress: 60,
      image: "🤖",
      team: ["Omkar Patil", "Anurag Pandey"],
      timeline: "Q3 2025",
      difficulty: "Advanced"
    },
    {
      id: 3,
      title: "Quantum Frontend",
      category: 'research',
      description: "Next-generation user interfaces powered by quantum computing principles and advanced React architectures.",
      longDescription: "Exploring the intersection of quantum computing concepts and frontend development. This experimental project aims to create interfaces that leverage quantum principles for enhanced user experiences.",
      tech: ["JavaScript", "React", "Quantum.js", "WebAssembly"],
      status: "Experimental",
      progress: 35,
      image: "⚛️",
      team: ["Rohit Jadhav"],
      timeline: "Q4 2025",
      difficulty: "Expert"
    },
    {
      id: 4,
      title: "Stellar Database",
      category: 'completed',
      description: "Distributed database systems engineered for interplanetary data storage and real-time synchronization.",
      longDescription: "Successfully deployed a robust database system capable of handling massive amounts of data across distributed networks. Features advanced replication and real-time synchronization capabilities.",
      tech: ["MongoDB", "Node.js", "GraphQL", "Redis"],
      status: "Deployed",
      progress: 100,
      image: "🗄️",
      team: ["Omkar Patil", "Anurag Pandey"],
      timeline: "Completed Q1 2025",
      difficulty: "Advanced"
    },
    {
      id: 5,
      title: "Mars Communication",
      category: 'active',
      description: "Real-time communication protocols designed for Mars colonies using advanced WebRTC and space-grade networking.",
      longDescription: "Building robust communication systems that can maintain reliable connections across vast distances. Includes advanced error correction and adaptive bandwidth management.",
      tech: ["WebRTC", "Socket.io", "Network Protocols", "C++"],
      status: "Testing Phase",
      progress: 75,
      image: "📡",
      team: ["Rohit Jadhav", "Omkar Patil"],
      timeline: "Q2 2025",
      difficulty: "Expert"
    },
    {
      id: 6,
      title: "Galactic Security",
      category: 'active',
      description: "Advanced cybersecurity solutions for space-based systems using blockchain and quantum encryption.",
      longDescription: "Comprehensive security framework designed to protect critical space infrastructure. Combines traditional cybersecurity with cutting-edge quantum encryption methods.",
      tech: ["Blockchain", "Encryption", "Cybersecurity", "Quantum"],
      status: "Active Mission",
      progress: 90,
      image: "🛡️",
      team: ["Anurag Pandey", "Omkar Patil"],
      timeline: "Q1 2025",
      difficulty: "Expert"
    }
  ];

  const filteredMissions = selectedCategory === 'all' 
    ? missions 
    : missions.filter(mission => mission.category === selectedCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Expert': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'Advanced': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      default: return 'text-green-400 bg-green-500/20 border-green-500/30';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active Mission': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'Deployed': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      case 'Testing Phase': return 'text-purple-400 bg-purple-500/20 border-purple-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            🌟 Active Missions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of cutting-edge projects that push the boundaries of technology and innovation. 
            Each mission represents our commitment to excellence and cosmic creativity.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {categories.map((category) => (
            <RippleButton
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600/30'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </RippleButton>
          ))}
        </motion.div>

        {/* Missions Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          layout
        >
          {filteredMissions.map((mission, index) => (
            <motion.div
              key={mission.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-gray-800/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500"
              whileHover={{ scale: 1.02, y: -5 }}
              onHoverStart={() => setHoveredMission(mission.id)}
              onHoverEnd={() => setHoveredMission(null)}
            >
              {/* Mission Header */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{mission.image}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {mission.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(mission.status)}`}>
                          {mission.status}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(mission.difficulty)}`}>
                          {mission.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-400">
                      {mission.progress}%
                    </div>
                    <div className="text-sm text-gray-400">
                      {mission.timeline}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: hoveredMission === mission.id ? `${mission.progress}%` : '0%' }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed mb-6">
                  {hoveredMission === mission.id ? mission.longDescription : mission.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-purple-300 mb-3">Technology Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {mission.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-lg text-sm border border-purple-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Team */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-purple-300 mb-3">Mission Team:</h4>
                  <div className="flex flex-wrap gap-2">
                    {mission.team.map((member, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-lg text-sm"
                      >
                        {member}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <RippleButton
                  onClick={() => alert(`🚀 Launching mission: ${mission.title}\n📊 Progress: ${mission.progress}%\n👥 Team: ${mission.team.join(', ')}`)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-xl text-white font-medium hover:shadow-lg transition-all duration-300"
                >
                  🚀 View Mission Details
                </RippleButton>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-2xl p-12 border border-purple-500/20">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Join Our Mission?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our cosmic crew. 
              Be part of something extraordinary and help shape the future of digital innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <RippleButton
                onClick={() => navigateToPage('crew')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 rounded-full font-bold text-white"
              >
                👨‍🚀 Meet Our Team
              </RippleButton>
              <RippleButton
                onClick={() => navigateToPage('contact')}
                className="bg-transparent border-2 border-purple-500 px-8 py-3 rounded-full font-bold text-purple-300 hover:bg-purple-500/20"
              >
                📡 Get In Touch
              </RippleButton>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MissionsPage;
