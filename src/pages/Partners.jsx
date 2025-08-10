import React from 'react';
import { Handshake, Globe, Trophy, Users, Building, Award } from 'lucide-react';
import advertisement1 from "../assets/img/banner1.jpg";
import Advertisement from "../components/Advertisement";
import anfa from "../assets/img/anfa.jpg";
import hafna from "../assets/img/hafna.jpg";
import viva from "../assets/img/vivaba.jpg";
import internation from "../assets/img/internation.jpg";
import pcb from "../assets/img/pcb.jpg";
import cfu from "../assets/img/cfu-black.jpg";
import uzb from "../assets/img/uzb.jpg";
import sport from "../assets/img/sport.jpg";

const Partners = () => {
  const internationalPartners = [
    {
      name: "Cricket Board of Pakistan (PCB)",
      image: pcb,
      type: "Cricket Board",
      description: "Strategic partnership for cricket development and training programs"
    },
    {
      name: "International Cricket Council (ICC)",
      image: internation,
      type: "Global Organization",
      description: "Official recognition and support for cricket development in Uzbekistan"
    }
  ];

  const nationalPartners = [
    {
      name: "Cricket Federation of Uzbekistan (CFU)",
      image: cfu,
      type: "National Federation",
      description: "Main governing body for cricket in Uzbekistan"
    },
    {
      name: "Ministry of Sports Development",
      image: sport,
      type: "Government Ministry",
      description: "Official government support for cricket development programs"
    },
    {
      name: "Uzbek State University of Physical Culture",
      image: uzb,
      type: "Educational Institution",
      description: "Academic partnership for sports education and training"
    }
  ];

  const clubPartners = [
    {
      name: "ANFA Cricket Club",
      image: anfa,
      type: "Cricket Club",
      description: "Leading cricket club promoting the sport at grassroots level"
    },
    {
      name: "HAFNA Cricket Association",
      image: hafna,
      type: "Cricket Association",
      description: "Regional cricket association fostering local talent development"
    },
    {
      name: "VIVA Cricket Academy",
      image: viva,
      type: "Cricket Academy",
      description: "Premier cricket academy for youth training and development"
    }
  ];

  const PartnerCard = ({ partner, index }) => (
    <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="flex-shrink-0">
          <div className="w-24 h-24 bg-white rounded-xl p-2 shadow-md">
            <img 
              src={partner.image} 
              alt={partner.name}
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-lg font-bold text-gray-800 mb-2">{partner.name}</h3>
          <div className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-xs font-semibold inline-block mb-3">
            {partner.type}
          </div>
          <p className="text-gray-700 leading-relaxed">{partner.description}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <div>
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <Globe className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">International Partners</h2>
                <p className="text-gray-600">Global Cricket Network</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="space-y-6">
              {internationalPartners.map((partner, index) => (
                <PartnerCard key={index} partner={partner} index={index} />
              ))}
            </div>
            
            <div className="mt-8 bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                <span className="w-6 p-1 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                  <Award className="text-white text-xl" />
                </span>
                Global Recognition
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Our international partnerships have been instrumental in gaining recognition from major cricket governing bodies and establishing Uzbekistan's presence in the global cricket community.
              </p>
            </div>
          </div>
        </div>

        {/* National Partners */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <Building className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">National Partners</h2>
                <p className="text-gray-600">Government & Institutional Support</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="space-y-6">
              {nationalPartners.map((partner, index) => (
                <PartnerCard key={index} partner={partner} index={index} />
              ))}
            </div>
            
            <div className="mt-8 bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                <span className="w-6 p-1 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                  <Handshake className="text-white text-xl" />
                </span>
                Strategic Collaboration
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Official government recognition and support for cricket development
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Academic partnerships for sports education and research
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Infrastructure development and facility sharing agreements
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Club Partners */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <Users className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Club Partners</h2>
                <p className="text-gray-600">Grassroots Development</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="space-y-6">
              {clubPartners.map((partner, index) => (
                <PartnerCard key={index} partner={partner} index={index} />
              ))}
            </div>
            
            <div className="mt-8 bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                <span className="w-6 p-1 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                  <Trophy className="text-white text-xl" />
                </span>
                Community Impact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/70 p-4 rounded-xl text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <Users className="text-white text-sm" />
                  </div>
                  <div className="font-bold text-green-800 text-lg">500+</div>
                  <div className="text-gray-700 text-sm">Active Players</div>
                </div>
                <div className="bg-white/70 p-4 rounded-xl text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <Trophy className="text-white text-sm" />
                  </div>
                  <div className="font-bold text-green-800 text-lg">25+</div>
                  <div className="text-gray-700 text-sm">Tournaments</div>
                </div>
                <div className="bg-white/70 p-4 rounded-xl text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <Building className="text-white text-sm" />
                  </div>
                  <div className="font-bold text-green-800 text-lg">8+</div>
                  <div className="text-gray-700 text-sm">Training Centers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partnership Benefits */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 border-b border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                <Handshake className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Partnership Benefits</h2>
                <p className="text-gray-600">Collaborative Growth</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <h3 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                    <Globe className="text-white text-sm" />
                  </span>
                  International Exposure
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Access to international tournaments and competitions
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Exchange programs with cricket boards worldwide
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <h3 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                    <Trophy className="text-white text-sm" />
                  </span>
                  Development Programs
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Professional coaching and training programs
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Youth development and grassroots initiatives
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <h3 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                    <Building className="text-white text-sm" />
                  </span>
                  Infrastructure Support
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Facility development and equipment provision
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Technical expertise and consultation services
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <h3 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                    <Award className="text-white text-sm" />
                  </span>
                  Recognition & Growth
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Official recognition from international cricket bodies
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Enhanced reputation and global cricket presence
                  </li>
                </ul>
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

export default Partners;