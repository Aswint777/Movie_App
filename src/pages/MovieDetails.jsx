import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { UseAuth } from "../AuthContext";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const { data, toggleTheme } = UseAuth();

  useEffect(() => {
    fetch(`https://api.tvmaze.com/shows/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  const date = movie?.premiered
    ? movie.premiered.split("-").reverse().join("-")
    : "";

  if (!movie) {
    return <h1 className="text-white">Loading...</h1>;
  }

  return (
   <div
  className="min-h-screen bg-cover bg-center"
  style={{
    backgroundImage: `url(${
      movie.image?.original || "https://via.placeholder.com/1280x720"
    })`,
  }}
>
  <div
    className={`min-h-screen flex items-center p-10 transition-all duration-300 ${
      data.theme === "dark" ? "bg-black/70" : "bg-white/20"
    }`}
  >
    <button
      onClick={toggleTheme}
      className="absolute top-5 right-5 px-4 py-2 rounded"
      style={{
        backgroundColor: data.theme === "dark" ? "white" : "black",
        color: data.theme === "dark" ? "black" : "white",
      }}
    >
      {data.theme}
    </button>

    <div className="flex flex-col md:flex-row gap-10 text-white">

      <img
        src={movie.image?.medium || "https://via.placeholder.com/300"}
        alt={movie.name}
        className="w-[300px] rounded-2xl shadow-2xl"
      />

      <div className="max-w-2xl">

        <h1 className="text-5xl font-bold mb-5">
          {movie.name}
        </h1>

        <div
          className="text-lg text-gray-300 mb-5"
          dangerouslySetInnerHTML={{
            __html: movie.summary || "No description available",
          }}
        />

        <p className="mb-2">
          ⭐ Rating: {movie.rating?.average}
        </p>

        <p className="mb-2">
          📅 Release Date: {date}
        </p>
        <p>language : {movie.language} </p>

      </div>
    </div>
  </div>
</div>
  );
}

export default MovieDetails;
