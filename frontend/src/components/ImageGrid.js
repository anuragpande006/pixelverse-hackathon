import React, { useState } from 'react';
import RippleButton from './RippleButton';

const ImageGrid = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const missions = [
    {
      id: 1,
      title: "Cosmic Web Design",
      description: "Creating stellar user experiences across the galaxy with modern frameworks and cosmic aesthetics.",
      tech: "React • CSS • Figma",
      status: "Active Mission",
      image: "🌌",
      progress: 85
    },
    {
      id: 2,
      title: "AI Nebula Project",
      description: "Developing machine learning algorithms for space exploration and intelligent cosmic systems.",
      tech: "Python • TensorFlow • AI",
      status: "In Progress",
      image: "🤖",
      progress: 60
    },
    {
      id: 3,
      title: "Quantum Frontend",
      description: "Next-generation user interfaces powered by quantum computing principles and advanced React.",
      tech: "JavaScript • Quantum JS • React",
      status: "Research Phase",
      image: "⚛️",
      progress: 35
    },
    {
      id: 4,
      title: "Stellar Database",
      description: "Distributed database systems designed for interplanetary data storage and real-time synchronization.",
      tech: "MongoDB • Node.js • GraphQL",
      status: "Deployed",
      image: "🗄️",
      progress: 100
    },
    {
      id: 5,
      title: "Mars Communication",
      description: "Real-time communication protocols for Mars colonies using advanced WebRTC and space-grade networking.",
      tech: "WebRTC • Socket.io • Network Protocol",
      status: "Testing",
      image: "📡",
      progress: 75
    },
    {
      id: 6,
      title: "Galactic Security",
      description: "Advanced cybersecurity solutions for space-based systems using blockchain and quantum encryption.",
      tech: "Blockchain • Encryption • Security",
      status: "Active Mission",
      image: "🛡️",
      progress: 90
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active Mission': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'Deployed': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Testing': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'In Progress': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const handleMissionClick = (mission) => {
    alert(`🚀 Opening mission: ${mission.title}\n📊 Progress: ${mission.progress}%\n🔧 Tech Stack: ${mission.tech}`);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          🌟 Active Missions
        </h2>
        <p className="text-xl text-purple-300 max-w-2xl mx-auto">
          Explore our ongoing cosmic projects and interactive experiences that push the boundaries of digital innovation.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {missions.map((mission, index) => (
          <div
            key={mission.id}
            className="relative bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 cursor-pointer transition-all duration-300 hover:scale-105 hover:border-purple-500/50"
            onMouseEnter={() => setHoveredItem(mission.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {/* Background Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 transition-opacity duration-300 ${
              hoveredItem === mission.id ? 'opacity-100' : 'opacity-0'
            }`} />
            
            {/* Content */}
            <div className="relative z-10 p-6">
              {/* Mission Icon */}
              <div className="text-center mb-4">
                <div className="text-6xl mb-3">{mission.image}</div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(mission.status)}`}>
                  {mission.status}
                </span>
              </div>
              
              {/* Mission Title */}
              <h3 className="text-2xl font-bold text-white mb-3 text-center">
                {mission.title}
              </h3>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-purple-300 mb-2">
                  <span>Progress</span>
                  <span>{mission.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: hoveredItem === mission.id ? `${mission.progress}%` : '0%' }}
                  />
                </div>
              </div>
            </div>

            {/* Hover Overlay */}
            <div className={`absolute inset-0 bg-gray-900/95 backdrop-blur-sm p-6 flex flex-col justify-center transition-all duration-300 ${
              hoveredItem === mission.id ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}>
              <div className="text-center">
                <div className="text-5xl mb-4">{mission.image}</div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {mission.title}
                </h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {mission.description}
                </p>
                <div className="mb-4">
                  <p className="text-purple-300 text-sm font-medium mb-2">
                    Tech Stack:
                  </p>
                  <p className="text-gray-400 text-xs mb-4">
                    {mission.tech}
                  </p>
                </div>
                <RippleButton
                  onClick={() => handleMissionClick(mission)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg text-white font-medium text-sm hover:shadow-lg transition-all"
                >
                  🚀 Launch Mission
                </RippleButton>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <RippleButton
          onClick={() => alert('🌟 Ready to contribute to our cosmic missions? Contact us!')}
          className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-full font-bold text-lg text-white hover:shadow-lg transition-all"
        >
          ✨ Join Our Mission Team
        </RippleButton>
      </div>
    </div>
  );
};

export default ImageGrid;
