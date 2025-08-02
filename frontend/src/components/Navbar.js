import React from 'react';

const Navbar = () => {
  const navItems = [
    { id: 'home', label: 'Launchpad', icon: '🚀' },
    { id: 'missions', label: 'Missions', icon: '🌟' },
    { id: 'crew', label: 'Crew', icon: '👨‍🚀' },
    { id: 'constellations', label: 'Constellations', icon: '✨' },
    { id: 'contact', label: 'Signal Earth', icon: '📡' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-gray-900/90 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer">
            PIXELVERSE
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-purple-600/20 rounded-lg transition-all duration-200"
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
