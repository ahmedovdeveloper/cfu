import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { ArrowLeft, Calendar, User, Target, RotateCcw, Award } from 'lucide-react';
import player1 from "../assets/img/player1.jpg";
import player2 from "../assets/img/player2.jpg";
import player3 from "../assets/img/player3.jpg";
import player4 from "../assets/img/player4.jpg";
import player5 from "../assets/img/player5.jpg";
import player6 from "../assets/img/player6.jpg";
import player7 from "../assets/img/player7.jpg";

const playersData = [
  { id: 1, name: "ALISHER GAYBULLAEV", role: "All rounder", batting_style: '-', bowling_style: "Right-Arm Leg Spinner", dob: "22 February 2008", img: player1 },
  { id: 2, name: "BOBIR ABDIEV", role: "All rounder", batting_style: 'Right hand batsman', bowling_style: "Right arm fast bowler", dob: "30 April 1997", img: player2 },
  { id: 3, name: "DILSHOD USMONOV", role: "Bowler", batting_style: 'Right hand batsman', bowling_style: "Right arm fast bowler", dob: "21 June 2009", img: player3 },
  { id: 4, name: "G'OLIB TUYCHIEV", role: "All rounder", batting_style: 'Right hand batsman', bowling_style: "Right arm fast bowler", dob: "21 July 1999", img: player4 },
  { id: 5, name: "JASUR ESHMAMATOV", role: "Bowler", batting_style: 'Right hand batsman', bowling_style: "Right arm fast bowler", dob: "18 May 2006", img: player5 },
  { id: 6, name: "SHUKURULLOH OMONKELDIYEV", role: "Bowler", batting_style: 'Left hand batsman', bowling_style: "Left arm fast bowler", dob: "15 August 2004", img: player6 },
  { id: 7, name: "YAKHYO GAYBULLAEV", role: "All Rounder", batting_style: 'Right hand batsman', bowling_style: "Right arm fast bowler", dob: "06 August 2005", img: player7 },
];

const PlayerDetail = () => {
  const { id } = useParams();
  const player = playersData.find((p) => p.id === parseInt(id));

  if (!player) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-3xl font-bold text-red-600 mb-2">Player Not Found</h2>
            <p className="text-gray-600 mb-6">The requested player could not be found.</p>
            <Link 
              to="/players" 
              className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Players
            </Link>
          </div>
        </div>
      </>
    );
  }

  const getRoleColor = (role) => {
    switch (role.toLowerCase()) {
      case 'all rounder':
        return { bg: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-600' };
      case 'bowler':
        return { bg: 'bg-red-500', light: 'bg-red-100', text: 'text-red-600' };
      case 'batsman':
        return { bg: 'bg-green-500', light: 'bg-green-100', text: 'text-green-600' };
      default:
        return { bg: 'bg-gray-500', light: 'bg-gray-100', text: 'text-gray-600' };
    }
  };

  const roleColors = getRoleColor(player.role);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-green-50">
        {/* Back Button */}
        <div className="pt-8 px-6">
          <div className="max-w-6xl mx-auto">
            <Link 
              to="/players" 
              className="inline-flex items-center px-4 py-2 bg-white text-gray-700 rounded-lg shadow-md hover:shadow-lg hover:bg-gray-50 transition-all duration-300 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2  transition-transform duration-300" />
              Back to Players
            </Link>
          </div>
        </div>

        <div className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                {/* Player Image Section */}
                <div className="lg:w-1/2 bg-gradient-to-br from-emerald-500 to-green-600 p-12 flex items-center justify-center relative">
                  {/* Decorative Elements */}
                  <div className="absolute top-8 right-8 w-20 h-20 bg-white/10 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-16 h-16 bg-white/10 rounded-full"></div>
                  
                  <div className="text-center relative z-10">
                    <div className="relative mb-8">
                      <img 
                        src={player.img} 
                        alt={player.name} 
                        className="w-80 h-80 rounded-3xl object-cover border-8 border-white shadow-2xl mx-auto"
                      />
                      <div className={`absolute -bottom-4 -right-4 ${roleColors.bg} text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg`}>
                        {player.role}
                      </div>
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-2">{player.name}</h1>
                    <div className="w-16 h-1 bg-white/50 mx-auto"></div>
                  </div>
                </div>

                {/* Player Details Section */}
                <div className="lg:w-1/2 p-12">
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Player Profile</h2>
                    <p className="text-gray-600">Complete information about the player</p>
                  </div>

                  <div className="space-y-6">
                    {/* Role */}
                    <div className="flex items-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-300">
                      <div className={`p-4 ${roleColors.light} rounded-xl mr-6`}>
                        <Award className={`w-6 h-6 ${roleColors.text}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Role</h3>
                        <p className="text-xl font-bold text-gray-800 mt-1">{player.role}</p>
                      </div>
                    </div>

                    {/* Date of Birth */}
                    <div className="flex items-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-300">
                      <div className="p-4 bg-purple-100 rounded-xl mr-6">
                        <Calendar className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Date of Birth</h3>
                        <p className="text-xl font-bold text-gray-800 mt-1">{player.dob}</p>
                      </div>
                    </div>

                    {/* Batting Style */}
                    <div className="flex items-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-300">
                      <div className="p-4 bg-yellow-100 rounded-xl mr-6">
                        <Target className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Batting Style</h3>
                        <p className="text-xl font-bold text-gray-800 mt-1">
                          {player.batting_style === '-' ? 'Not Specified' : player.batting_style}
                        </p>
                      </div>
                    </div>

                    {/* Bowling Style */}
                    <div className="flex items-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-300">
                      <div className="p-4 bg-orange-100 rounded-xl mr-6">
                        <RotateCcw className="w-6 h-6 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Bowling Style</h3>
                        <p className="text-xl font-bold text-gray-800 mt-1">{player.bowling_style}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-10">
                    <Link 
                      to="/players" 
                      className="w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl font-semibold hover:from-emerald-700 hover:to-green-700 transform transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      View All Players
                      <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PlayerDetail;