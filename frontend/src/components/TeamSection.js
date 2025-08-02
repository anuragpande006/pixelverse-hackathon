import React, { useState } from 'react';

const TeamSection = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: "Anurag Pandey",
      role: "Mission Commander",
      specialty: "Full-Stack Development",
      avatar: "👨‍🚀",
      bio: "Leading our cosmic crew through the digital frontier with expertise in modern web technologies and system architecture.",
      skills: ["React", "Node.js", "JavaScript", "MongoDB"],
      status: "Active"
    },
    {
      id: 2,
      name: "Rohit Jadhav",
      role: "Chief Engineer",
      specialty: "Frontend Development",
      avatar: "👨‍💻",
      bio: "Crafting stellar user interfaces and interactive experiences that bridge the gap between design and functionality.",
      skills: ["React", "CSS", "UI/UX", "TypeScript"],
      status: "Active"
    },
    {
      id: 3,
      name: "Omkar Patil",
      role: "Systems Specialist",
      specialty: "Backend Development",
      avatar: "👨‍🔧",
      bio: "Building robust backend systems and APIs that power our cosmic applications across the digital universe.",
      skills: ["Node.js", "Python", "Databases", "APIs"],
      status: "Active"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          👨‍🚀 Meet Our Cosmic Crew
        </h2>
        <p className="text-xl text-purple-300 max-w-2xl mx-auto">
          The brilliant minds behind PixelVerse - united in our mission to explore the digital cosmos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Team Member List */}
        <div className="space-y-4">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className={`p-6 rounded-xl cursor-pointer transition-all duration-300 border ${
                selectedMember?.id === member.id
                  ? 'bg-purple-600/20 border-purple-500/50 shadow-lg'
                  : 'bg-gray-800/30 border-gray-700/30 hover:bg-gray-700/40 hover:border-purple-500/30'
              }`}
              onClick={() => setSelectedMember(member)}
            >
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{member.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">
                      {member.name}
                    </h3>
                    <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-medium">
                      {member.status}
                    </span>
                  </div>
                  <p className="text-purple-300 font-medium">
                    {member.role}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {member.specialty}
                  </p>
                </div>
                <div className="text-purple-400">
                  {selectedMember?.id === member.id ? '◀' : '▶'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Member Profile */}
        <div className="lg:sticky lg:top-8">
          {selectedMember ? (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20">
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 text-6xl bg-gray-700/50 rounded-full flex items-center justify-center">
                  {selectedMember.avatar}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {selectedMember.name}
                </h3>
                <p className="text-purple-300 font-medium mb-1">
                  {selectedMember.role}
                </p>
                <p className="text-gray-400 text-sm mb-4">
                  {selectedMember.specialty}
                </p>
                <span className="bg-green-500/20 text-green-300 border border-green-500/30 px-4 py-2 rounded-full text-sm font-medium">
                  {selectedMember.status}
                </span>
              </div>

              <div className="space-y-6">
                {/* Bio */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">
                    Mission Bio
                  </h4>
                  <p className="text-gray-300 leading-relaxed">
                    {selectedMember.bio}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">
                    Core Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-lg font-medium text-white hover:shadow-lg transition-all">
                  📡 Contact {selectedMember.name}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-8 border border-gray-700/30 text-center">
              <div className="text-6xl mb-4">👋</div>
              <h3 className="text-xl font-bold text-white mb-2">
                Select a Crew Member
              </h3>
              <p className="text-gray-400">
                Click on any team member to learn more about their cosmic expertise
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
