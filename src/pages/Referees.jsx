import React, { useState } from 'react';
import referance1 from "../assets/img/rafarance.jpg";
import { FaUsers, FaChevronDown, FaChevronUp, FaBaseballBall, FaBowlingBall, FaUserTie, FaStar, FaTrophy } from 'react-icons/fa';

const Referees = () => {
  const [users] = useState([
    {
      name: "KHALIQ DAD NOORI",
      role: "Cricket Coach Level II",
      batting_style: 'Right hand batting',
      bowling_style: "Right arm bowling",
      type: "Head Coach",
      img: referance1,
      experience: "10+ years",
      achievements: ["Level II Certified Coach", "International Training Program Graduate", "Youth Development Specialist"],
      specialization: "Batting and Bowling Techniques"
    }
  ]);

  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (index) => {
    setExpandedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="min-h-screen">
      <div>
        {/* Header Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <FaUsers className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Referees & Coaches</h2>
                <p className="text-gray-600">Professional Cricket Officials</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Meet our certified <strong className="text-green-600">referees and coaches</strong> who ensure fair play and 
              professional development of cricket in Uzbekistan. Our officials are trained to international standards.
            </p>
            
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                <span className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                  <FaTrophy className="text-white text-sm" />
                </span>
                Our Standards
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  International certification and training standards
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Continuous professional development programs
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Commitment to fair play and sportsmanship
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Referees/Coaches Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {users.map((user, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 transform  transition-all duration-300">
              {/* Card Header - Always Visible */}
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 border-b border-gray-100">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                    <img 
                      src={user.img} 
                      alt={user.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="w-full h-full items-center justify-center text-green-600 hidden">
                      <FaUserTie className="text-3xl" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{user.name}</h3>
                  <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    <FaStar className="text-sm mr-2" />
                    <span className="font-semibold text-sm">{user.type}</span>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="text-center mb-4">
                  <p className="text-gray-600 font-medium">{user.role}</p>
                </div>

                {/* Expandable Content */}
                <div className={`transition-all duration-500 overflow-hidden ${expandedCards[index] ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    {/* Batting & Bowling Styles */}
                    <div className="grid grid-cols-1 gap-3">
                      <div className="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded-xl">
                        <div className="flex items-center">
                          <FaBaseballBall className="text-green-600 mr-2" />
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Batting Style</p>
                            <p className="font-semibold text-gray-800">{user.batting_style}</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded-xl">
                        <div className="flex items-center">
                          <FaBowlingBall className="text-green-600 mr-2" />
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Bowling Style</p>
                            <p className="font-semibold text-gray-800">{user.bowling_style}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Experience */}
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Experience</p>
                      <p className="font-semibold text-gray-800">{user.experience}</p>
                    </div>

                    {/* Specialization */}
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Specialization</p>
                      <p className="font-semibold text-gray-800">{user.specialization}</p>
                    </div>

                    {/* Achievements */}
                    <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Achievements</p>
                      <ul className="space-y-1">
                        {user.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-start">
                            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span className="text-sm text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* More Button */}
                <button 
                  onClick={() => toggleCard(index)}
                  className="w-full mt-4 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center"
                >
                  <span className="mr-2">
                    {expandedCards[index] ? 'Show Less' : 'More Details'}
                  </span>
                  {expandedCards[index] ? 
                    <FaChevronUp className="text-sm" /> : 
                    <FaChevronDown className="text-sm" />
                  }
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <FaTrophy className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Our Officials</h2>
                <p className="text-gray-600">Professional Standards</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaUserTie className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{users.length}</h3>
                <p className="text-gray-600 font-medium">Certified Coaches</p>
              </div>

              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaTrophy className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Level II</h3>
                <p className="text-gray-600 font-medium">Certification</p>
              </div>

              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaStar className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">10+</h3>
                <p className="text-gray-600 font-medium">Years Experience</p>
              </div>

              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaUsers className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">100%</h3>
                <p className="text-gray-600 font-medium">Professional</p>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
              <p className="text-center text-gray-700 leading-relaxed">
                Our referees and coaches maintain the highest professional standards, ensuring quality cricket 
                development and fair play across all levels of the sport in <strong className="text-green-600">Uzbekistan</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Referees;