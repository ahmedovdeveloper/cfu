import React from 'react';
import { Quote, Award, Globe, Users } from 'lucide-react';
import img from "../assets/img/ourbrand.jpg"

const OurBoard = () => {
  return (
    <div className="min-h-screen">
      <div>
        {/* Header Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <Users className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Our Board</h2>
                <p className="text-gray-600">Leadership & Vision</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              
              {/* Left Column - Image and Basic Info */}
              <div className="space-y-6">
                <div className="relative">
                  <div className="bg-gradient-to-r from-green-100 to-green-200 p-4 rounded-2xl">
                    <img 
                      src={img} 
                      alt="Aziz G. Mihliev - Founder of Cricket in Uzbekistan" 
                      className="w-full h-80 object-cover rounded-xl shadow-lg"
                    />
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Aziz G. Mihliev</h3>
                  <div className="space-y-3">
                    <div className="bg-white/70 p-3 rounded-xl flex items-center">
                      <Award className="w-5 h-5 text-green-600 mr-3" />
                      <span className="font-medium text-gray-800">Founder & President</span>
                    </div>
                    <div className="bg-white/70 p-3 rounded-xl flex items-center">
                      <Globe className="w-5 h-5 text-green-600 mr-3" />
                      <span className="font-medium text-gray-800">Cricket Promoter</span>
                    </div>
                    <div className="bg-white/70 p-3 rounded-xl flex items-center">
                      <Users className="w-5 h-5 text-green-600 mr-3" />
                      <span className="font-medium text-gray-800">Visionary Leader</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Biography */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
                  <div className="flex items-start mb-4">
                    <Quote className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <blockquote className="text-gray-700 italic leading-relaxed">
                      "Uzbekistan is a land of sport loving people. Cricket resembles the 'chillah' of the Uzbek national game which is played with long and short sticks."
                    </blockquote>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
                  <h4 className="font-bold text-green-800 mb-3 flex items-center">
                    <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                      <Globe className="text-white text-sm" />
                    </span>
                    The Journey Begins
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Mr. Aziz G. Mihliev discovered cricket during his college years in Bengaluru, India, where he learned and played the sport alongside his peers. This experience ignited his dream to introduce cricket to Uzbekistan, which became reality in 2019.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl">
                    <div className="flex items-center mb-2 ">
                      <span className="w-6 h-6 p-1 bg-green-600 rounded-full flex items-center justify-center mr-2">
                        <Award className="text-white text-xl" />
                      </span>
                      <h5 className="font-bold text-green-800">ICC Recognition</h5>
                    </div>
                    <p className="text-gray-700 text-sm">CFU granted associate membership by ICC in 2022</p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl">
                    <div className="flex items-center mb-2">
                      <span className="w-6 h-6 p-1 bg-green-600 rounded-full flex items-center justify-center mr-2">
                        <Users className="text-white text-xl" />
                      </span>
                      <h5 className="font-bold text-green-800">Team Development</h5>
                    </div>
                    <p className="text-gray-700 text-sm">Regional teams like Barlos, Afrosiyob, ANFA established</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-gray-50 p-6 rounded-2xl">
              <p className="text-gray-700 leading-relaxed mb-4">
                By gathering supporters and submitting registration documents to the Ministry of Justice, he began developing a comprehensive cricket program for Uzbekistan. The initiative received support from the Ministry of Sports Development and international recognition from both the ICC and ACC in Dubai, UAE.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Mr. Mihliev believes the future of cricket in Uzbekistan is bright and works tirelessly toward his vision of seeing the national team compete in and win the World Cricket Championship, bringing fame and honor to his beloved country.
              </p>
            </div>
          </div>
        </div>

        {/* Foreword Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <Quote className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Foreword by Aziz Mihliev</h2>
                <p className="text-gray-600">Vision for Cricket in Uzbekistan</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
                <p className="text-gray-700 leading-relaxed">
                  The growth and development of sport over recent years have been immense. Sport has created international incidents and helped resolve international disputes. Introducing a new sport to a nation can be challenging, however, the advantages it brings to the country and world sports arena are numerous.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
                <p className="text-gray-700 leading-relaxed">
                  We are glad and proud of having successfully introduced cricket in Uzbekistan in 2019 and involving a great number of young people in this interesting sport. Cricket is one of the most renowned global games, popular in India, Sri Lanka, Bangladesh, Pakistan, Afghanistan, UAE, UK, Australia, South Africa, with growing popularity worldwide.
                </p>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
                <h3 className="font-bold text-green-800 mb-4 flex items-center">
                  <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                    <Award className="text-white text-sm" />
                  </span>
                  Benefits of Cricket
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    'Encourages team spirit',
                    'Fosters discipline', 
                    'Builds character',
                    'Develops leadership',
                    'Excellent fitness exercise',
                    'Improves concentration'
                  ].map((benefit, index) => (
                    <div key={benefit} className="bg-white/70 p-3 rounded-xl flex items-center">
                      <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Cricket in Uzbekistan will not only contribute to the country's sporting presence globally but also contribute to economic and social growth throughout our country. This book introduces the game of cricket, its rules, formats, and more.
                </p>
                
                <div className="bg-white/70 p-4 rounded-xl text-center">
                  <p className="text-lg font-semibold text-green-600 mb-2">
                    "I hope that in the near future Uzbekistan will be listed in World Cricket Rankings."
                  </p>
                  <p className="text-gray-600 italic">Thank you.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurBoard;