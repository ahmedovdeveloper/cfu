import React, { useState } from "react";
import Header from "../components/Header";
import { Link, Outlet } from "react-router-dom";

const About = () => {
  const [activeFilter, setActiveFilter] = useState("About");

  return (
    <>
      <Header />
      <div className="px-6 py-10 max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-green-700">About Us</h1>
        
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Link
            to="text"
            onClick={() => setActiveFilter("About")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeFilter === "About"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-green-100"
            }`}
          >
            About
          </Link>

          <Link
            to="our/board"
            onClick={() => setActiveFilter("Our-Board")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeFilter === "Our-Board"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-green-100"
            }`}
          >
            Our Board
          </Link>

          <Link
            to="partners"
            onClick={() => setActiveFilter("Partners")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeFilter === "Partners"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-green-100"
            }`}
          >
            Partners
          </Link>

          <Link
            to="teams"
            onClick={() => setActiveFilter("Teams")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeFilter === "Teams"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-green-100"
            }`}
          >
            Teams
          </Link>

          <Link
            to="referees"
            onClick={() => setActiveFilter("Referees")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeFilter === "Referees"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-green-100"
            }`}
          >
            Referees
          </Link>

          <Link
            to="management"
            onClick={() => setActiveFilter("Management")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeFilter === "Management"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-green-100"
            }`}
          >
            Management
          </Link>
        </div>
        <Outlet />
      </div>
    </>
  );
};

export default About;
