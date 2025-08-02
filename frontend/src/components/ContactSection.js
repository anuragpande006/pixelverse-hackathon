import React, { useState } from 'react';
import RippleButton from './RippleButton';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    alert(`🚀 Signal sent from ${formData.name || 'Anonymous Explorer'}! We'll respond via cosmic communication soon.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleSocialClick = (platform) => {
    alert(`🌟 Opening ${platform} portal...`);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          📡 Signal Earth
        </h2>
        <p className="text-xl text-purple-300 max-w-2xl mx-auto">
          Ready to embark on a cosmic journey with us? Send us a signal and let's create something extraordinary together.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Form */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white mb-6">
            🌌 Send Us a Signal
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@galaxy.com"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your cosmic project ideas..."
                rows="4"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none resize-none"
              />
            </div>
          </div>

          <RippleButton
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-lg font-bold text-lg text-white hover:shadow-lg transition-all"
          >
            🚀 Send Signal to Space
          </RippleButton>
        </div>

        {/* Contact Info & Social */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-white mb-6">
            🌟 Connect with Our Crew
          </h3>
          
          {/* Contact Cards */}
          <div className="space-y-4">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20">
              <h4 className="text-lg font-semibold text-white mb-2">
                📧 Mission Control
              </h4>
              <p className="text-purple-300">pixelverse@cosmic.dev</p>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20">
              <h4 className="text-lg font-semibold text-white mb-2">
                🌍 Earth Coordinates
              </h4>
              <p className="text-purple-300">Somewhere in the Digital Galaxy</p>
            </div>
          </div>

          {/* Social Media Buttons with Ripple Effect */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              🔗 Follow Our Cosmic Journey
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <RippleButton
                onClick={() => handleSocialClick('LinkedIn')}
                className="bg-blue-600/20 border border-blue-500/30 px-4 py-3 rounded-lg text-blue-300 hover:bg-blue-600/30 transition-all"
              >
                💼 LinkedIn
              </RippleButton>
              
              <RippleButton
                onClick={() => handleSocialClick('GitHub')}
                className="bg-gray-600/20 border border-gray-500/30 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-600/30 transition-all"
              >
                🐱 GitHub
              </RippleButton>
              
              <RippleButton
                onClick={() => handleSocialClick('Twitter')}
                className="bg-cyan-600/20 border border-cyan-500/30 px-4 py-3 rounded-lg text-cyan-300 hover:bg-cyan-600/30 transition-all"
              >
                🐦 Twitter
              </RippleButton>
              
              <RippleButton
                onClick={() => handleSocialClick('Discord')}
                className="bg-indigo-600/20 border border-indigo-500/30 px-4 py-3 rounded-lg text-indigo-300 hover:bg-indigo-600/30 transition-all"
              >
                💬 Discord
              </RippleButton>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center pt-6">
            <RippleButton
              onClick={() => alert('🎉 Welcome to the PixelVerse team!')}
              className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 rounded-lg font-bold text-white hover:shadow-lg transition-all"
            >
              ✨ Join Our Cosmic Crew
            </RippleButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
