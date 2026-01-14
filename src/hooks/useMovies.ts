import { useQuery } from "@tanstack/react-query";
import { fetchAllMovies } from "../services/movieService";

/**
 * Hook to fetch all movies from all pages
 * Uses React Query for caching and state management
 */
export const useAllMovies = () => {
  return useQuery({
    queryKey: ["movies", "all"],
    queryFn: fetchAllMovies,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24, // 24 hours (formerly cacheTime)
  });
};
