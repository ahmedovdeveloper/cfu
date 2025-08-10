import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
// import { Link } from "react-router-dom"; // Commented out for demo

const matches = [
  {
    id: 1,
    date: "21 October 2024",
    time: "9:00 PM",
    venue: "Tashkent Cricket Stadium",
    league: "National T20 Cup",
    team1: { name: "KASHKADARYA", shortName: "KAS", logo: "🦅" },
    team2: { name: "TERMIZ TIGERS", shortName: "TIG", logo: "🐅" },
    status: "upcoming",
  },
  {
    id: 2,
    date: "22 October 2024",
    time: "7:00 PM",
    venue: "Bukhara Sports Complex",
    league: "National T20 Cup",
    team1: { name: "BUKHARA", shortName: "BUK", logo: "🛡️" },
    team2: { name: "SAMARKAND", shortName: "SAM", logo: "⚔️" },
    status: "upcoming",
  },
  {
    id: 3,
    date: "23 October 2024",
    time: "8:30 PM",
    venue: "Central Cricket Ground",
    league: "National T20 Cup",
    team1: { name: "ANFA CRICKET", shortName: "ANF", logo: "🏏" },
    team2: { name: "AFROSIYOB", shortName: "AFR", logo: "⚡" },
    status: "upcoming",
  },
  {
    id: 4,
    date: "24 October 2024",
    time: "6:00 PM",
    venue: "Ferghana Stadium",
    league: "National T20 Cup",
    team1: { name: "FERGHANA", shortName: "FER", logo: "🌟" },
    team2: { name: "KHORAZM", shortName: "KHO", logo: "👑" },
    status: "upcoming",
  },
  {
    id: 5,
    date: "25 October 2024",
    time: "9:30 PM",
    venue: "Navoi Cricket Arena",
    league: "National T20 Cup",
    team1: { name: "NAVOI EAGLES", shortName: "NAV", logo: "🦅" },
    team2: { name: "JIZZAKH LIONS", shortName: "JIZ", logo: "🦁" },
    status: "upcoming",
  },
  {
    id: 6,
    date: "26 October 2024",
    time: "7:30 PM",
    venue: "Urgench Sports Hub",
    league: "National T20 Cup",
    team1: { name: "URGENCH UNITED", shortName: "URG", logo: "⭐" },
    team2: { name: "QARSHI KNIGHTS", shortName: "QAR", logo: "🗡️" },
    status: "upcoming",
  },
];

const Matches = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);
  const [cardsToShow, setCardsToShow] = React.useState(1);

  // Responsive cards calculation
  React.useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1280) {
        setCardsToShow(3); // xl: 3 cards
      } else if (window.innerWidth >= 1024) {
        setCardsToShow(2); // lg: 2 cards
      } else {
        setCardsToShow(1); // md and below: 1 card
      }
    };

    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  // Auto slider with responsive card count
  React.useEffect(() => {
    if (!isHovered) {
      const maxSlide = Math.ceil(matches.length / cardsToShow) - 1;
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isHovered, cardsToShow]);

  const MatchCard = ({ match, isCompact = false }) => (
    <div className={`group relative bg-white rounded-2xl ${isCompact ? 'p-4' : 'p-4 sm:p-6'} border-2 border-gray-200 hover:border-green-500 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/10 shadow-lg w-full h-full`}>
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
        <span className="bg-green-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-bold shadow-md">
          {isCompact ? 'T20' : match.league}
        </span>
      </div>

      {/* Date and Time */}
      <div className={`${isCompact ? 'mb-4' : 'mb-4 sm:mb-6'}`}>
        <div className="flex items-center gap-2 text-green-400 mb-1">
          <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-xs sm:text-sm font-medium">{match.date}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-xs sm:text-sm">{match.time}</span>
        </div>
      </div>

      {/* Teams */}
      <div className={`flex items-center justify-between ${isCompact ? 'mb-4' : 'mb-4 sm:mb-6'}`}>
        <div className="flex flex-col items-center text-center flex-1">
          <div className={`${isCompact ? 'w-12 h-12' : 'w-12 h-12 sm:w-16 sm:h-16'} bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-2 sm:mb-3 ${isCompact ? 'text-lg' : 'text-lg sm:text-2xl'} group-hover:scale-110 transition-transform border-2 border-gray-300`}>
            {match.team1.logo}
          </div>
          <h3 className={`font-bold ${isCompact ? 'text-xs' : 'text-xs sm:text-sm'} mb-1 text-gray-900`}>{match.team1.shortName}</h3>
          <p className={`${isCompact ? 'text-xs' : 'text-xs'} text-gray-500 leading-tight hidden sm:block`}>{match.team1.name}</p>
        </div>
        
        <div className="flex flex-col items-center mx-2 sm:mx-4">
          <div className={`${isCompact ? 'w-8 h-8' : 'w-8 h-8 sm:w-12 sm:h-12'} bg-green-500 rounded-full flex items-center justify-center mb-1 sm:mb-2 shadow-lg`}>
            <span className={`text-white font-bold ${isCompact ? 'text-xs' : 'text-xs sm:text-sm'}`}>VS</span>
          </div>
          <div className="w-6 sm:w-8 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
        </div>
        
        <div className="flex flex-col items-center text-center flex-1">
          <div className={`${isCompact ? 'w-12 h-12' : 'w-12 h-12 sm:w-16 sm:h-16'} bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-2 sm:mb-3 ${isCompact ? 'text-lg' : 'text-lg sm:text-2xl'} group-hover:scale-110 transition-transform border-2 border-gray-300`}>
            {match.team2.logo}
          </div>
          <h3 className={`font-bold ${isCompact ? 'text-xs' : 'text-xs sm:text-sm'} mb-1 text-gray-900`}>{match.team2.shortName}</h3>
          <p className={`${isCompact ? 'text-xs' : 'text-xs'} text-gray-500 leading-tight hidden sm:block`}>{match.team2.name}</p>
        </div>
      </div>

      {/* Venue */}
      <div className={`flex items-center gap-2 text-gray-600 ${isCompact ? 'mb-3' : 'mb-3 sm:mb-4'}`}>
        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
        <span className="text-xs sm:text-sm truncate">{match.venue}</span>
      </div>

      {/* Action Button */}
      <button className={`w-full bg-green-500 hover:text-white text-gray-800 ${isCompact ? 'py-2' : 'py-2 sm:py-3'} rounded-lg transition-all duration-300 font-medium border-2 border-gray-200 hover:border-green-500 text-xs sm:text-sm`}>
        {isCompact ? 'Details' : 'Match Details'}
      </button>

      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );

  const maxSlide = Math.ceil(matches.length / cardsToShow) - 1;

  return (
    <section className="bg-white text-gray-900 py-8 sm:py-12 lg:py-16">
      <div className="container mx-auto px-4 w-full max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-6 sm:h-8 bg-green-500 rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">Matches</h2>
            </div>
          </div>
          <div className="text-left sm:text-center mt-4 sm:mt-0">
            <a
              href="/matches"
              className="inline-flex items-center px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 bg-green-500 text-white font-medium rounded-full hover:bg-green-600 transform transition-all duration-300 shadow-lg hover:shadow-xl text-sm lg:text-base"
            >
              <span className="hidden sm:inline">See All Matches</span>
              <span className="sm:hidden">All Matches</span>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-1 sm:ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Desktop/Tablet: Responsive Slider */}
        <div
          className="relative overflow-hidden w-full hidden sm:block"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * (100 / cardsToShow)}%)` }}
          >
            {matches.map((match) => (
              <div 
                key={match.id} 
                className={`flex-shrink-0 px-2 ${
                  cardsToShow === 3 ? 'w-1/3' : 
                  cardsToShow === 2 ? 'w-1/2' : 'w-full'
                }`}
              >
                <MatchCard match={match} />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentSlide(prev => prev === 0 ? maxSlide : prev - 1)}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white border-2 border-gray-200 hover:border-green-500 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-10"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentSlide(prev => prev === maxSlide ? 0 : prev + 1)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white border-2 border-gray-200 hover:border-green-500 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-10"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Indicators */}
          <div className="flex justify-center items-center gap-2 mt-6 sm:mt-8">
            {Array.from({ length: maxSlide + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-green-500 w-6"
                    : "bg-gray-300 hover:bg-gray-400 w-2"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile: Vertical Stack */}
        <div className="space-y-4 sm:hidden">
          {matches.slice(0, 3).map((match) => (
            <MatchCard key={match.id} match={match} isCompact={true} />
          ))}
          
          {matches.length > 3 && (
            <div className="text-center pt-4">
              <a
                href="/matches"
                className="text-green-500 font-medium text-sm hover:text-green-600 transition-colors"
              >
                View {matches.length - 3} more matches →
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Matches;