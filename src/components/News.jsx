import React from 'react';
import { Link } from 'react-router-dom';

const newsItems = [
  {
    title: 'Strengthening International Cricket Ties',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '15 January 2025',
    category: 'INTERNATIONAL'
  },
  {
    title: 'Congratulations to our National Football Team',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '12 January 2025',
    category: 'UZBEKISTAN'
  },
  {
    title: 'Order of the Minister of Sports of the Republic...',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '10 January 2025',
    category: 'UZBEKISTAN'
  },
  {
    title: 'Future of Women\'s Cricket in Focus at CFU Head O...',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '8 January 2025',
    category: 'INVOLVEMENT'
  },
  {
    title: 'ICC Asia Meeting: Uzbekistan Highlights Cricket Pr...',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '5 January 2025',
    category: 'INTERNATIONAL'
  },
  {
    title: 'Cricket at Navruz Festival!',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '3 January 2025',
    category: 'GALLERY'
  },
  {
    title: 'The CFU signed a MoC with Tashkent Perfect Univers...',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '1 January 2025',
    category: 'INVOLVEMENT'
  },
  {
    title: 'CRIIOO Program Expands Across Uzbekistan!',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '28 December 2024',
    category: 'UZBEKISTAN'
  },
  {
    title: 'Women in Cricket: Uzbekistan Coaches Collaborate o...',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '25 December 2024',
    category: 'BLOG'
  },
  {
    title: 'Youth Cricket Development Program Launched',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '22 December 2024',
    category: 'UZBEKISTAN'
  },
  {
    title: 'International Cricket Academy Opens in Tashkent',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '20 December 2024',
    category: 'INTERNATIONAL'
  },
  {
    title: 'Cricket Equipment Donation Drive Success',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '18 December 2024',
    category: 'INVOLVEMENT'
  },
  {
    title: 'Behind the Scenes: Training Camp Highlights',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '15 December 2024',
    category: 'GALLERY'
  },
  {
    title: 'Cricket Coaching Techniques: A Deep Dive',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '12 December 2024',
    category: 'BLOG'
  },
  {
    title: 'Regional Cricket Championship Announced',
    image: 'https://www.cfu.uz/upload/687e2b2597f9a861932685.jpg',
    date: '10 December 2024',
    category: 'INTERNATIONAL'
  }
];

const News = () => {
  return (
    <section className="bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-1 bg-green-500 rounded-full"></div>
            <span className="text-green-500 font-medium text-lg tracking-wider uppercase">Cricket Federation</span>
            <div className="w-12 h-1 bg-green-500 rounded-full"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Latest News
          </h1>
          <p className="text-gray-700 text-xl max-w-2xl mx-auto leading-relaxed">
            Stay updated with the latest developments in Uzbekistan cricket
          </p>
        </div>

        {/* News Grid */}
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.slice(0, 5).map((item, index) => (
            <article 
              key={`${item.title}-${item.date}-${index}`} 
              className="group relative overflow-hidden rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-gray-700 backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>

                {/* Date Badge */}
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/90 text-white backdrop-blur-sm">
                    {item.date}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-gray-800 text-xl font-bold leading-tight mb-3 group-hover:text-green-500 transition-colors duration-300 line-clamp-2">
                  {item.title}
                </h3>
                
                {/* Read More Link */}
                <div className="flex items-center justify-between mt-4">
                  <button className="inline-flex items-center text-green-500 font-medium hover:text-green-600 transition-colors duration-200 group-hover:gap-2">
                    <span>Read More</span>
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </article>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link to="/news" className="inline-flex items-center px-8 py-4 bg-green-500 text-white font-medium rounded-full hover:bg-green-600 transform transition-all duration-300 shadow-lg hover:shadow-xl">
            <span>See All News</span>
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default News;