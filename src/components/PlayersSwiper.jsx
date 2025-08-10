import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star, ArrowRight, Eye, Zap } from "lucide-react";
import player1 from "../assets/img/player1.jpg";
import player2 from "../assets/img/player2.jpg";
import player3 from "../assets/img/player3.jpg";
import player4 from "../assets/img/player4.jpg";
import player5 from "../assets/img/player5.jpg";
import player6 from "../assets/img/player6.jpg";
import player7 from "../assets/img/player7.jpg";
import advertisement2 from "../assets/img/banner2.jpg"
import Advertisement from "./Advertisement";

const PlayersSwiper = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const players = [
    { id: 1, name: "ALISHER GAYBULLAEV", role: "All Rounder", img: player1, specialty: "Leg Spinner" },
    { id: 2, name: "BOBIR ABDIEV", role: "All Rounder", img: player2, specialty: "Fast Bowler" },
    { id: 3, name: "DILSHOD USMONOV", role: "Bowler", img: player3, specialty: "Fast Bowler" },
    { id: 4, name: "G'OLIB TUYCHIEV", role: "All Rounder", img: player4, specialty: "Fast Bowler" },
    { id: 5, name: "JASUR ESHMAMATOV", role: "Bowler", img: player5, specialty: "Fast Bowler" },
    { id: 6, name: "SHUKURULLOH", role: "Bowler", img: player6, specialty: "Left Arm Fast" },
    { id: 7, name: "YAKHYO GAYBULLAEV", role: "All Rounder", img: player7, specialty: "Fast Bowler" },
  ];

  // Check screen size and update mobile state
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const slides = useMemo(() => {
    const itemsPerSlide = isMobile ? 1 : 3; // 1 item per slide on mobile, 3 on desktop
    const chunk = [];
    for (let i = 0; i < players.length; i += itemsPerSlide) {
      chunk.push(players.slice(i, i + itemsPerSlide));
    }
    return chunk;
  }, [players, isMobile]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const go = (dir) => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => {
      if (dir === "next") return prev === slides.length - 1 ? 0 : prev + 1;
      return prev === 0 ? slides.length - 1 : prev - 1;
    });
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  return (
    <section className="py-12 sm:py-16 md:py-24 overflow-hidden relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-3 sm:px-4 py-2 bg-green-100 rounded-full border border-green-200">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
            <span className="text-xs sm:text-sm font-medium text-green-700">TEAM ROSTER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-4">
            Players
          </h2>
        </div>

        <div className="relative">
          {/* Main Swiper Container */}
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-50 border border-gray-200 p-4 sm:p-6 md:p-8">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {slides.map((group, idx) => (
                <div 
                  key={idx} 
                  className={`min-w-full grid gap-4 sm:gap-6 md:gap-8 ${
                    isMobile 
                      ? 'grid-cols-1' 
                      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {group.map((player, index) => (
                    <div
                      key={player.id}
                      className="group relative rounded-2xl ml-3     sm:rounded-3xl overflow-hidden bg-green-500 hover:bg-green-600 transition-all duration-700 hover:shadow-2xl hover:shadow-green-500/30 hover:-translate-y-1 sm:hover:-translate-y-2"
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <div className="relative p-4 sm:p-6 md:p-8">
                        {/* Role Badge */}
                        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 px-2 sm:px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30 backdrop-blur-sm">
                          {player.role}
                        </div>

                        {/* Player Image */}
                        <div className="relative mx-auto w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-52 lg:h-52 mb-4 sm:mb-6 md:mb-8">
                          <div className="absolute inset-0 bg-green-400 rounded-2xl sm:rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                          <img
                            src={player.img}
                            alt={player.name}
                            className="relative z-10 w-full h-full object-cover rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-white/30 group-hover:border-white/50 transition-all duration-500 shadow-2xl"
                          />
                          <div className="absolute inset-0 z-20 rounded-2xl sm:rounded-3xl bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                          
                          {/* Hover Overlay */}
                          <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                            <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 transform scale-0 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                              <Eye className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
                            </div>
                          </div>
                        </div>

                        {/* Player Info */}
                        <div className="text-center mb-4 sm:mb-6 md:mb-8 space-y-2 sm:space-y-3">
                          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-green-100 transition-colors duration-300 leading-tight">
                            {player.name}
                          </h3>
                          <p className="text-sm sm:text-base text-green-100 font-medium">{player.specialty}</p>
                          <div className="w-16 sm:w-20 h-1 bg-white/60 mx-auto rounded-full group-hover:bg-white group-hover:w-24 sm:group-hover:w-32 transition-all duration-500" />
                        </div>

                        {/* View Profile Button */}
                        <Link
                          to={`/player/${player.id}`}
                          className="w-full block group/btn"
                        >
                          <div className="w-full flex items-center justify-center p-3 sm:p-4 bg-white/20 hover:bg-white hover:text-green-600 transition-all duration-500 border border-white/30 hover:border-white rounded-xl sm:rounded-2xl backdrop-blur-sm group-hover/btn:shadow-lg text-white">
                            <span className="mr-2 sm:mr-3 text-xs sm:text-sm font-semibold transition-colors duration-300">VIEW PROFILE</span>
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 transition-all duration-300" />
                          </div>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons - Hidden on mobile, visible on larger screens */}
          <button
            onClick={() => go("prev")}
            className="hidden md:block absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 bg-white hover:bg-green-500 hover:text-white border border-gray-200 hover:border-green-500 p-3 lg:p-4 rounded-xl lg:rounded-2xl text-gray-700 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/25"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
          <button
            onClick={() => go("next")}
            className="hidden md:block absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 bg-white hover:bg-green-500 hover:text-white border border-gray-200 hover:border-green-500 p-3 lg:p-4 rounded-xl lg:rounded-2xl text-gray-700 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/25"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>

          {/* Mobile Navigation Buttons */}
          <div className="md:hidden flex justify-between mt-6">
            <button
              onClick={() => go("prev")}
              className="bg-white hover:bg-green-500 hover:text-white border border-gray-200 hover:border-green-500 p-3 rounded-xl text-gray-700 transition-all duration-300 shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => go("next")}
              className="bg-white hover:bg-green-500 hover:text-white border border-gray-200 hover:border-green-500 p-3 rounded-xl text-gray-700 transition-all duration-300 shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 sm:gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 sm:h-3 rounded-full transition-all duration-500 ${
                  i === currentIndex 
                    ? "bg-green-500 w-8 sm:w-12 shadow-lg shadow-green-500/50" 
                    : "bg-gray-300 hover:bg-gray-400 w-6 sm:w-8"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Advertisement */}
        <div className="mt-8 sm:mt-12 md:mt-16">
          <Advertisement url={advertisement2} />
        </div>
      </div>
    </section>
  );
};

export default PlayersSwiper;