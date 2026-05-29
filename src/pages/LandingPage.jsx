import React from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
    const navigate = useNavigate()
  return (
    <div className="bg-[url('/public/movie-background-collage_23-2149876005.avif')] h-screen bg-cover bg-center">
      <div className="bg-black/60 h-full flex flex-col justify-center items-center text-center px-5">
        <h1 className="text-white text-6xl md:text-7xl font-extrabold mb-6">
          Unlimited Movies,
          <br />
          TV Shows & More
        </h1>

        <p className="text-gray-300 text-lg md:text-2xl max-w-2xl mb-8">
          Discover trending movies, explore top-rated shows, and enjoy endless
          entertainment anytime, anywhere.
        </p>

        <div className="flex gap-4">
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-semibold "
           onClick={()=>navigate("/home")}>
            Explore Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
