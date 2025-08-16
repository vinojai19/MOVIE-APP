import React, { useContext } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WatchListContext } from "../context/WatchListContext‎";

const Moviecard = ({ movie }) => {
  const { toggleWatchlist, watchlist } = useContext(WatchListContext);
  const inWatchList = watchlist.some((m) => m.id === movie.id);

  return (
    <div
      className="bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 relative"
    >
      {/* Movie Poster */}
      <img
        src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold truncate">{movie.title}</h3>
        <p className="text-sm text-gray-400">{movie.release_date}</p>
      </div>

      {/* Watchlist Button */}
      <button
        className="absolute top-3 right-3 text-red-500 text-2xl"
        onClick={() => toggleWatchlist(movie)}
      >
        {inWatchList ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
};

export default Moviecard;
