import React, { useState } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Eye } from 'lucide-react';
import player1 from "../assets/img/player1.jpg";
import player2 from "../assets/img/player2.jpg";
import player3 from "../assets/img/player3.jpg";
import player4 from "../assets/img/player4.jpg";
import player5 from "../assets/img/player5.jpg";
import player6 from "../assets/img/player6.jpg";
import player7 from "../assets/img/player7.jpg";
import advertisement2 from "../assets/img/banner2.jpg";
import Advertisement from "../components/Advertisement";
const Players = () => {
  const [users] = useState([
    { id: 1, name: "ALISHER GAYBULLAEV", img: player1 },
    { id: 2, name: "BOBIR ABDIEV", img: player2 },
    { id: 3, name: "DILSHOD USMONOV", img: player3 },
    { id: 4, name: "G'OLIB TUYCHIEV", img: player4 },
    { id: 5, name: "JASUR ESHMAMATOV", img: player5 },
    { id: 6, name: "SHUKURULLOH", img: player6 },
    { id: 7, name: "YAKHYO GAYBULLAEV", img: player7 },
  ]);

  return (
    <>
      <Header />
      <div className="min-h-screen">
        {/* Hero Section */}
        <div className="relative py-24 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full mb-8 shadow-xl">
              <Users className="w-10 h-10 text-white" />
            </div>
           <h2 className='text-5xl font-bold font-stretch-expanded mb-3 text-green-500'>Players</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600 mx-auto rounded-full shadow-lg"></div>
          </div>
        </div>

        {/* Players Grid */}
        <div className="pb-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
              {users.map((player, index) => (
                <div 
                  key={player.id} 
                  className="group relative rounded-2xl overflow-hidden border border-gray-700/50 hover:border-emerald-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/25"
                  style={{
                    animationDelay: `${index * 150}ms`
                  }}
                >
                  {/* Glowing effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-green-600/0 group-hover:from-emerald-500/10 group-hover:to-green-600/10 transition-all duration-500"></div>
                  
                  {/* Top glow line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Player Image Container */}
                  <div className="relative p-8">
                    <div className="relative mx-auto w-48 h-48 mb-6">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl -rotate-3 group-hover:-rotate-6 transition-transform duration-500 opacity-50"></div>
                      <img 
                        src={player.img} 
                        alt={player.name} 
                        className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white/10 group-hover:border-emerald-400/50 transition-all duration-500" 
                      />
                      <div className="absolute inset-0 z-20 rounded-2xl bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-black/50 transition-all duration-500"></div>
                      
                      {/* Hover overlay with eye icon */}
                      <div className="absolute inset-0 z-30 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="bg-emerald-500/90 backdrop-blur-sm rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                          <Eye className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Player Name */}
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300 leading-tight">
                        {player.name}
                      </h3>
                      <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-400 to-green-500 mx-auto opacity-60 group-hover:opacity-100 group-hover:w-24 transition-all duration-300"></div>
                    </div>
                    
                    {/* View Profile Button - Fixed Link Issue */}
                    <Link
                      to={`/player/${player.id}`}
                      className="relative z-40 w-full block"
                      onClick={(e) => e.stopPropagation()} // Prevent event bubbling
                    >
                      <div className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 text-white rounded-xl font-bold tracking-wide hover:from-emerald-500 hover:via-green-500 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-emerald-500/50 group/button border border-emerald-500/20">
                        <span className="mr-3 text-lg">VIEW PROFILE</span>
                        <ArrowRight className="w-5 h-5 group-hover/button:translate-x-2 transition-transform duration-300" />
                      </div>
                    </Link>
                  </div>

                  {/* Corner decorative elements */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-emerald-400 rounded-full opacity-60 group-hover:opacity-100 group-hover:scale-150 transition-all duration-300"></div>
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-green-400 rounded-full opacity-60 group-hover:opacity-100 group-hover:scale-150 transition-all duration-300"></div>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-2">
          <Advertisement url={advertisement2} />
        </div>
      </div>
    </>
  );
};

export default Players;