import { useState } from "react";
import type { Movie } from "../types";
import { extractYearFromReleaseDate } from "../utils";

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const releaseYear = extractYearFromReleaseDate(movie.release_date);

  return (
    <div
      className={`bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transition-all duration-300 ${
        isExpanded ? "col-span-full lg:col-span-2" : ""
      }`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Collapsed State */}
      {!isExpanded && (
        <div className="h-full">
          {/* Poster */}
          <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
            {movie.poster_path ? (
              <img
                src={movie.poster_path}
                alt={movie.original_title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-300">
                <span className="text-gray-500">No Image</span>
              </div>
            )}
          </div>

          {/* Movie Info */}
          <div className="p-4">
            <h3 className="font-bold text-lg mb-2 line-clamp-2">
              {movie.original_title}
            </h3>

            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">{releaseYear}</span>
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="text-sm font-semibold">
                  {movie.vote_average?.toFixed(1) || "N/A"}
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-700 line-clamp-3">
              {movie.overview}
            </p>

            <div className="mt-3 text-xs text-blue-600 font-semibold">
              Click to see cast →
            </div>
          </div>
        </div>
      )}

      {/* Expanded State */}
      {isExpanded && (
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Poster on the left */}
            <div className="lg:col-span-1">
              {movie.poster_path ? (
                <img
                  src={movie.poster_path}
                  alt={movie.original_title}
                  className="w-full rounded-lg shadow-md"
                />
              ) : (
                <div className="w-full h-80 flex items-center justify-center bg-gray-300 rounded-lg">
                  <span className="text-gray-500">No Image</span>
                </div>
              )}
            </div>

            {/* Details on the right */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-2">
                {movie.original_title}
              </h2>

              <div className="flex items-center gap-4 mb-4">
                <span className="text-gray-600">{releaseYear}</span>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500 text-lg">★</span>
                  <span className="font-semibold">
                    {movie.vote_average?.toFixed(1) || "N/A"}/10
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">Overview</h3>
                <p className="text-gray-700 leading-relaxed">
                  {movie.overview}
                </p>
              </div>

              {/* Cast Section */}
              {movie.casts && movie.casts.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3">Cast</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {movie.casts.slice(0, 6).map((cast) => (
                      <div key={cast.id} className="p-3 bg-gray-100 rounded-lg">
                        <p className="font-medium text-sm">{cast.name}</p>
                        {cast.character && (
                          <p className="text-xs text-gray-600">
                            as {cast.character}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  {movie.casts.length > 6 && (
                    <p className="text-sm text-gray-600 mt-2">
                      +{movie.casts.length - 6} more cast members
                    </p>
                  )}
                </div>
              )}

              <button
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(false);
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
