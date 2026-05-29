import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const navigate = useNavigate()

  const fetchMovies = (searchTerm) => {
    const url = searchTerm
      ? `https://api.tvmaze.com/search/shows?q=${searchTerm}`
      : `https://api.tvmaze.com/shows`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (searchTerm) {
          setMovies(data.map((item) => item.show));
        } else {
          setMovies(data);          
        }
      });
      
  };

  useEffect(() => {
    fetchMovies(query);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(query);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-black via-purple-950 to-red-950 p-5">
      
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="p-2 border rounded w-full rounded-2xl border-amber-50 text-white"
        />
        <button className="bg-red-600 text-white px-4 rounded-2xl">
          Search
        </button>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-4xl">
        {movies.map((movie) => (
          <div key={movie.id} className="bg-black text-white p-2 rounded-2xl ">
            <img
              src={movie.image?.original ||  "https://via.placeholder.com/300x450"}
              alt={movie.name}
              className="rounded-2xl"
                onClick={() => navigate(`/movie/${movie.id}`)}

            />
            <div className="flex justify-center">

            <h2 className="text-sm mt-2">{movie.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
