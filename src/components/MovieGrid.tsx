import type { Movie } from "../types";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
  movies: Movie[];
  isLoading: boolean;
  error?: Error | null;
  isLoadingMore?: boolean;
  hasMore?: boolean;
  sentinelRef?: React.RefObject<HTMLDivElement>;
}

export const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  isLoading,
  error,
  isLoadingMore = false,
  hasMore = false,
  sentinelRef,
}) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading movies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center text-red-600">
          <p className="font-semibold text-lg">Error loading movies</p>
          <p className="text-sm mt-2">{error.message}</p>
        </div>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center text-gray-600">
          <p className="text-lg font-semibold">No movies found</p>
          <p className="text-sm mt-2">Try adjusting your search criteria</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Sentinel element for infinite scroll */}
      {hasMore && (
        <div
          ref={sentinelRef}
          className="flex items-center justify-center py-12 col-span-full"
        >
          {isLoadingMore && (
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-600 text-sm">
                Loading more movies...
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
};
