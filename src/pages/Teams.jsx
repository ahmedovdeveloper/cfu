import React from 'react';
import team1 from "../assets/img/team1.png";
import team2 from "../assets/img/team2.png";
import team3 from "../assets/img/team3.png";
import team4 from "../assets/img/team4.png";
import team5 from "../assets/img/team5.png";
import team6 from "../assets/img/team6.png";
import team7 from "../assets/img/team7.png";
import team8 from "../assets/img/team8.png";
import team9 from "../assets/img/team9.png";
import team10 from "../assets/img/team10.jpg";
import team11 from "../assets/img/team11.png";
import advertisement1 from "../assets/img/banner1.jpg";
import Advertisement from "../components/Advertisement";
const teams = [
  { name: "BUKHARA DEFENDERS", img: team1 },
  { name: "KASHKADARYA BARLOS", img: team2 },
  { name: "AFROSIYOB CRICKET CLUB", img: team3 },
  { name: "ANFA CRICKET CLUB", img: team4 },
  { name: "FERGHANA RANGERS", img: team5 },
  { name: "SAMARKAND WARRIORS", img: team6 },
  { name: "TERMIZ TIGERS", img: team7 },
  { name: "TASHKENT EAGLES", img: team8 },
  { name: "KHORAZM KINGS", img: team9 },
  { name: "TASHKENT TRANSFORMERS", img: team10 },
  { name: "ANDIJAN ANGELS", img: team11 },
];

const Teams = () => {
  return (
    <div className="py-10 px-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">Teams</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {teams.map((team, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center hover:shadow-xl transition duration-300"
          >
            <img
              src={team.img}
              alt={team.name}
              className="w-32 h-32 object-contain mb-4"
            />
            <h2 className="text-center text-lg font-semibold">{team.name}</h2>
          </div>
        ))}
      </div>
      <div className="mt-16">
          <Advertisement url={advertisement1} />
        </div>
    </div>
  );
};

export default Teams;
