import React from 'react';

const InfiniteMarquee = () => {
  const skills = [
    { name: 'React', icon: '⚛️' },
    { name: 'JavaScript', icon: '🟨' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'CSS', icon: '🎨' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'AI/ML', icon: '🤖' },
    { name: 'Blockchain', icon: '⛓️' },
    { name: 'Cloud', icon: '☁️' },
    { name: 'DevOps', icon: '🔧' },
    { name: 'UI/UX', icon: '✨' },
    { name: 'Mobile', icon: '📱' }
  ];

  // Duplicate for smooth infinite loop
  const duplicatedSkills = [...skills, ...skills];

  return (
    <div className="w-full py-8 bg-gray-900 relative overflow-hidden">
      <h3 className="text-3xl font-bold text-center mb-8 text-purple-300">
        Our Cosmic Technology Stack
      </h3>

      <div className="relative whitespace-nowrap">
        <div
          className="inline-block"
          style={{
            whiteSpace: 'nowrap',
            paddingLeft: '100%',
            animation: 'marquee 30s linear infinite'
          }}
        >
          {duplicatedSkills.map((skill, index) => (
            <span
              key={`${skill.name}-${index}`}
              className="inline-flex items-center space-x-3 bg-gray-800/50 backdrop-blur-sm px-6 py-4 rounded-full border border-purple-500/20 mr-6"
              style={{ whiteSpace: 'nowrap' }}
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="text-white font-medium">{skill.name}</span>
            </span>
          ))}
        </div>

        {/* Left and Right Gradient Overlay for fade effect */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-gray-900 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-gray-900 to-transparent z-10" />
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
};

export default InfiniteMarquee;
