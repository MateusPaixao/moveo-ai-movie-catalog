import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SearchBar, MovieGrid } from "./components";
import { useAllMovies, useSearchMovies, useInfiniteScroll } from "./hooks";

const queryClient = new QueryClient();

function AppContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: movies, isLoading, error } = useAllMovies();
  const filteredMovies = useSearchMovies(movies, searchTerm);

  // Use infinite scroll with filtered movies
  const { displayedMovies, isLoadingMore, hasMore, sentinelRef } =
    useInfiniteScroll(filteredMovies, { moviesPerPage: 20 });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">
            🎬 Movie Catalog
          </h1>
          <p className="text-gray-600 text-lg">
            Discover and explore movies from our catalog
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          resultCount={filteredMovies.length}
        />

        {/* Movie Grid */}
        <MovieGrid
          movies={displayedMovies}
          isLoading={isLoading}
          error={error}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          sentinelRef={sentinelRef}
        />
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
