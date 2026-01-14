import { useMemo } from "react";
import type { Movie } from "../types";

/**
 * Hook to search movies client-side
 * Filters movies based on the search term
 */
export const useSearchMovies = (
  movies: Movie[] | undefined,
  searchTerm: string
) => {
  return useMemo(() => {
    if (!movies) return [];

    if (!searchTerm.trim()) return movies;

    const lowerSearchTerm = searchTerm.toLowerCase().trim();

    return movies.filter(
      (movie) =>
        movie.original_title.toLowerCase().includes(lowerSearchTerm) ||
        movie.title?.toLowerCase().includes(lowerSearchTerm)
    );
  }, [movies, searchTerm]);
};
