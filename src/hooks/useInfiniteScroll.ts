import { useEffect, useRef, useState, useCallback } from "react";
import type { Movie } from "../types";

interface UseInfiniteScrollOptions {
  initialPage?: number;
  moviesPerPage?: number;
}

/**
 * Hook to implement infinite scrolling functionality
 * Fetches movies page by page as user scrolls to the bottom
 */
export const useInfiniteScroll = (
  allMovies: Movie[] | undefined,
  options: UseInfiniteScrollOptions = {}
) => {
  const { initialPage = 1, moviesPerPage = 20 } = options;

  const [displayedMovies, setDisplayedMovies] = useState<Movie[]>([]);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Load initial movies when allMovies data is available
  useEffect(() => {
    if (allMovies && allMovies.length > 0) {
      setDisplayedMovies(allMovies.slice(0, moviesPerPage));
      setCurrentPage(1);
      setHasMore(allMovies.length > moviesPerPage);
    }
  }, [allMovies, moviesPerPage]);

  // Load more movies
  const loadMore = useCallback(() => {
    if (!allMovies || isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);

    // Simulate a small delay to feel more natural
    setTimeout(() => {
      const nextPage = currentPage + 1;
      const startIndex = (nextPage - 1) * moviesPerPage;
      const endIndex = startIndex + moviesPerPage;

      const newMovies = allMovies.slice(0, endIndex);
      setDisplayedMovies(newMovies);
      setCurrentPage(nextPage);
      setHasMore(endIndex < allMovies.length);
      setIsLoadingMore(false);
    }, 300);
  }, [allMovies, currentPage, moviesPerPage, isLoadingMore, hasMore]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      {
        rootMargin: "200px", // Start loading 200px before reaching the bottom
      }
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => {
      if (sentinelRef.current) {
        observer.unobserve(sentinelRef.current);
      }
    };
  }, [loadMore, hasMore, isLoadingMore]);

  return {
    displayedMovies,
    isLoadingMore,
    hasMore,
    sentinelRef,
  };
};
