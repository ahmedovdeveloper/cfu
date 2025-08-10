import React, { useState } from 'react';
import management1 from "../assets/img/management1.jpg";
import management2 from "../assets/img/management2.jpg";
import management3 from "../assets/img/management3.jpg";
import management4 from "../assets/img/management4.jpg";
import management5 from "../assets/img/management5.jpg";
import advertisement1 from "../assets/img/banner1.jpg";
import Advertisement from "../components/Advertisement";
import { FaUsers, FaPhone, FaEnvelope, FaUserTie, FaBullhorn, FaUniversalAccess, FaGlobe, FaMapMarkerAlt } from 'react-icons/fa';

const Management = () => {
  const [users] = useState([
    {
      name: "FAZLIDDIN IBODULLAEV",
      type: "Chief Executive Officer",
      phone: "+998 97 470 01 43",
      email: "ceo@cfu.uz",
      img: management1,
      icon: FaUserTie,
      description: "Leading the strategic vision and overall operations of CFU"
    },
    {
      name: "Rakhimjon Ergashev",
      type: "Media and Marketing Manager",
      phone: "+998 90 993 88 08",
      email: "marketing@cfu.uz",
      img: management2,
      icon: FaBullhorn,
      description: "Driving brand awareness and media relations for cricket development"
    },
    {
      name: "Jakhongir Murodov",
      type: "Head of Disabled Cricket Department",
      phone: "+998 97 330 25 63",
      email: "info@cfu.uz",
      img: management3,
      icon: FaUniversalAccess,
      description: "Promoting inclusive cricket opportunities for all athletes"
    },
    {
      name: "Sardor Khodjimuradov",
      type: "Regional Manager",
      phone: "+998 98 123 61 61",
      email: "info@cfu.uz",
      img: management4,
      icon: FaMapMarkerAlt,
      description: "Coordinating regional cricket development across Uzbekistan"
    },
    {
      name: "Sokhib Yakubov",
      type: "Head of International Relations Department",
      phone: "+998 90 345 75 57",
      email: "info@cfu.uz",
      img: management5,
      icon: FaGlobe,
      description: "Building global partnerships and international cricket relations"
    },
  ]);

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
                <h2 className="text-2xl font-bold text-gray-800">Management Team</h2>
                <p className="text-gray-600">Leadership & Administration</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Meet the dedicated leadership team behind the <strong className="text-green-600">Cricket Federation of Uzbekistan (CFU)</strong>. 
              Our management combines passion for cricket with professional expertise to drive the sport's development across the nation.
            </p>
            
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                <span className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                  <FaUsers className="text-white text-sm" />
                </span>
                Our Leadership Vision
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Strategic development of cricket infrastructure
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Building international partnerships and relations
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Promoting inclusive cricket for all communities
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Management Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {users.map((user, index) => {
            const IconComponent = user.icon;
            return (
              <div key={index} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 transform  transition-transform duration-300">
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 border-b border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-3">
                      <IconComponent className="text-white text-lg" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
                      <p className="text-green-600 font-semibold">{user.type}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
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
                          <IconComponent className="text-4xl" />
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 space-y-4">
                      <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl">
                        <p className="text-gray-700 leading-relaxed italic">
                          {user.description}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center bg-gray-50 p-3 rounded-xl">
                          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mr-3">
                            <FaPhone className="text-white text-sm" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                            <p className="font-semibold text-gray-800">{user.phone}</p>
                          </div>
                        </div>

                        <div className="flex items-center bg-gray-50 p-3 rounded-xl">
                          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mr-3">
                            <FaEnvelope className="text-white text-sm" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                            <p className="font-semibold text-gray-800">{user.email}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Team Stats Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <FaUsers className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Team Overview</h2>
                <p className="text-gray-600">Our Organizational Structure</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaUserTie className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">1</h3>
                <p className="text-gray-600 font-medium">CEO</p>
              </div>

              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaBullhorn className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">1</h3>
                <p className="text-gray-600 font-medium">Marketing Manager</p>
              </div>

              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaUsers className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">2</h3>
                <p className="text-gray-600 font-medium">Department Heads</p>
              </div>

              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaMapMarkerAlt className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">1</h3>
                <p className="text-gray-600 font-medium">Regional Manager</p>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
              <p className="text-center text-gray-700 leading-relaxed">
                Our management team works collaboratively to ensure the <strong className="text-green-600">Cricket Federation of Uzbekistan</strong> 
                continues to grow and develop cricket at all levels across the country, from grassroots to international competition.
              </p>
            </div>
          </div>
        </div>
      </div>
       <div className="mt-16">
          <Advertisement url={advertisement1} />
        </div>
    </div>
  );
};

export default Management;