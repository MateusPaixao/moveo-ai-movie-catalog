import type { Movie, PaginatedResponse } from "../types";

const API_BASE_URL = "https://jsonfakery.com/movies/paginated";

/**
 * Fetch all movies from all pages
 * This will aggregate all pages into a single array
 */
export const fetchAllMovies = async (): Promise<Movie[]> => {
  const allMovies: Movie[] = [];
  let currentPage = 1;
  let hasMorePages = true;

  while (hasMorePages) {
    try {
      const response = await fetch(`${API_BASE_URL}?page=${currentPage}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch movies: ${response.statusText}`);
      }

      const data: PaginatedResponse = await response.json();

      if (data.data && Array.isArray(data.data)) {
        allMovies.push(...data.data);
      }

      // Check if there are more pages
      // TODO: Since the API is mocked and has 500 pages, limit to 5 pages for demonstration and less loading
      //   if (data.current_page >= data.last_page) {
      if (data.current_page >= 5) {
        hasMorePages = false;
      }

      currentPage++;
    } catch (error) {
      console.error(`Error fetching page ${currentPage}:`, error);
      hasMorePages = false;
    }
  }

  return allMovies;
};

/**
 * Fetch a specific page of movies
 */
export const fetchMoviesPage = async (
  page: number = 1
): Promise<PaginatedResponse> => {
  const response = await fetch(`${API_BASE_URL}?page=${page}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.statusText}`);
  }

  return response.json();
};
