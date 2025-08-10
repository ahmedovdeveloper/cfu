import React, { useState } from "react";
import Header from "../components/Header";
import { Link, Outlet } from "react-router-dom";
import advertisement1 from "../assets/img/banner1.jpg";
import Advertisement from "../components/Advertisement";
import { FaUniversity, FaBullseye, FaLandmark, FaHandsHelping, FaGlobeAmericas, FaTrophy } from 'react-icons/fa'; // Imported specific icons

const AboutText = () => {
  const [activeFilter, setActiveFilter] = useState("About");

  return (
    <div className="min-h-screen">
      <div>
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <FaUniversity className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Foundation & Mission</h2>
                <p className="text-gray-600">November 29, 2019</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The <strong className="text-green-600">Cricket Federation of Uzbekistan (CFU)</strong> was established on 
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded mx-2 font-semibold">November 29, 2019</span> 
              when it received the Certificate about the State Registration by the Ministry of Justice of the Republic of Uzbekistan.
            </p>
            
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                <span className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                  <FaBullseye className="text-white text-sm" />
                </span>
                Our Main Goals
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Promote and develop cricket in Uzbekistan
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Enhance cricket's status in all respects
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Promote a healthy lifestyle among the population
                </li>
              </ul>
            </div>

            <div className="mt-6 bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-600">
                <strong>Charter Approved:</strong> October 15, 2019 by the Protocol of the Authorized Collegial Meeting of the Cricket Council of the Republic of Uzbekistan.
              </p>
            </div>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <FaLandmark className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Leadership</h2>
                <p className="text-gray-600">Visionary Leadership</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl mb-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                The president of the CFU is <strong className="text-green-600 text-xl">Aziz Mihliev</strong> who has shown his initiative in developing cricket in Uzbekistan and who has achieved and deployed it officially. His interests and motives played an important role in the formation of the CFU and its further development throughout the country.
              </p>
            </div>

            <blockquote className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
              <div className="flex items-start mb-4">
                <span className="text-4xl text-green-400 mr-3">"</span>
                <div>
                  <p className="text-lg text-gray-700 leading-relaxed italic mb-4">
                    Since cricket is a popular sport in many parts of the world, we also decided to develop this sport as we believe that our youth are very competent and have shown great results in different types of championships. Cricket can bring new opportunities, new insights, and new goals to our country.
                  </p>
                  <div className="bg-white/70 p-3 rounded-xl">
                    <p className="text-sm text-gray-600">
                      <strong>Aziz Mihliev</strong> - President of CFU<br />
                      <em>Interview with Shounak Sarkar, Sports Journalist at Emerging Cricket</em>
                    </p>
                  </div>
                </div>
              </div>
            </blockquote>
          </div>
        </div>

        {/* Organization & Activities */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <FaHandsHelping className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Organization & Activities</h2>
                <p className="text-gray-600">Non-governmental Public Organization</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <h3 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                    <FaBullseye className="text-white text-sm" />
                  </span>
                  Funding Model
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Self-funded organization with volunteer staff eagerly promoting Uzbekistan Cricket worldwide
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <h3 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                    <FaUniversity className="text-white text-sm" />
                  </span>
                  Training Programs
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Since 2020, providing theoretical and practical courses to coaches and players locally and abroad
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
              <h3 className="font-bold text-green-800 mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                  <FaHandsHelping className="text-white text-sm" />
                </span>
                Strategic Partnerships (MOU)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/70 p-4 rounded-xl flex items-center">
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
                  <span className="text-gray-700 font-medium">Uzbek State University of Physical Culture</span>
                </div>
                <div className="bg-white/70 p-4 rounded-xl flex items-center">
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
                  <span className="text-gray-700 font-medium">Cricket Board of Pakistan (PCB)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* International Relations */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <FaGlobeAmericas className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Global Outreach</h2>
                <p className="text-gray-600">2020-2022 International Expansion</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="mb-8">
              <h3 className="font-bold text-gray-800 mb-4">Official Delegations Sent To:</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['India', 'Tajikistan', 'UAE', 'Turkey', 'Pakistan', 'Afghanistan'].map((country, index) => (
                  <div key={country} className="bg-gradient-to-r from-green-100 to-green-200 p-3 rounded-xl text-center transform hover:scale-105 transition-transform duration-200">
                    <span className="font-medium text-green-800">{country}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
              <h3 className="font-bold text-green-800 mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                  <FaTrophy className="text-white text-sm" />
                </span>
                Local Tournaments
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/70 p-4 rounded-xl text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <FaTrophy className="text-white text-sm" />
                  </div>
                  <span className="font-medium text-gray-800">Triangular Series</span>
                </div>
                <div className="bg-white/70 p-4 rounded-xl text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <FaTrophy className="text-white text-sm" />
                  </div>
                  <span className="font-medium text-gray-800">ANFA Tashkent T20</span>
                </div>
                <div className="bg-white/70 p-4 rounded-xl text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <FaTrophy className="text-white text-sm" />
                  </div>
                  <span className="font-medium text-gray-800">Junior Triangular Series</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <Advertisement url={advertisement1} />
        </div>
      </div>
    </div>
  );
};

export default AboutText;