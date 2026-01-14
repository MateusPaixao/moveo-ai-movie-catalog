import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MovieGrid } from "../MovieGrid";
import type { Movie } from "../../types";

const mockMovies: Movie[] = [
  {
    id: 1,
    original_title: "Movie 1",
    title: "Movie 1",
    overview: "Overview 1",
    release_date: "01/01/2023",
    poster_path: "https://example.com/1.jpg",
    vote_average: 8.5,
  },
  {
    id: 2,
    original_title: "Movie 2",
    title: "Movie 2",
    overview: "Overview 2",
    release_date: "01/02/2023",
    poster_path: "https://example.com/2.jpg",
    vote_average: 7.5,
  },
  {
    id: 3,
    original_title: "Movie 3",
    title: "Movie 3",
    overview: "Overview 3",
    release_date: "01/03/2023",
    poster_path: "https://example.com/3.jpg",
    vote_average: 9.0,
  },
];

describe("MovieGrid", () => {
  describe("Rendering Movies", () => {
    it("should render all movies in the grid", () => {
      render(<MovieGrid movies={mockMovies} isLoading={false} error={null} />);

      expect(screen.getByText("Movie 1")).toBeInTheDocument();
      expect(screen.getByText("Movie 2")).toBeInTheDocument();
      expect(screen.getByText("Movie 3")).toBeInTheDocument();
    });

    it("should render movie cards with correct data", () => {
      render(<MovieGrid movies={mockMovies} isLoading={false} error={null} />);

      expect(screen.getByText("Overview 1")).toBeInTheDocument();
      expect(screen.getByText("Overview 2")).toBeInTheDocument();
      expect(screen.getByText("Overview 3")).toBeInTheDocument();
    });

    it("should render correct number of movie cards", () => {
      const { container } = render(
        <MovieGrid movies={mockMovies} isLoading={false} error={null} />
      );

      const movieCards = container.querySelectorAll(".bg-white.rounded-lg");
      expect(movieCards).toHaveLength(3);
    });

    it("should render with grid layout classes", () => {
      const { container } = render(
        <MovieGrid movies={mockMovies} isLoading={false} error={null} />
      );

      const gridContainer = container.querySelector(".grid");
      expect(gridContainer).toHaveClass(
        "grid-cols-1",
        "sm:grid-cols-2",
        "lg:grid-cols-3"
      );
    });
  });

  describe("Empty State", () => {
    it("should display empty state message when no movies", () => {
      render(<MovieGrid movies={[]} isLoading={false} error={null} />);

      expect(screen.getByText("No movies found")).toBeInTheDocument();
      expect(
        screen.getByText("Try adjusting your search criteria")
      ).toBeInTheDocument();
    });

    it("should display empty state in centered container", () => {
      const { container } = render(
        <MovieGrid movies={[]} isLoading={false} error={null} />
      );

      const emptyState = container.querySelector(
        ".flex.items-center.justify-center"
      );
      expect(emptyState).toBeInTheDocument();
      expect(emptyState).toHaveClass("min-h-96");
    });

    it("should not render movie grid when movies list is empty", () => {
      const { container } = render(
        <MovieGrid movies={[]} isLoading={false} error={null} />
      );

      const gridContainer = container.querySelector(
        ".grid.grid-cols-1.sm\\:grid-cols-2"
      );
      expect(gridContainer).not.toBeInTheDocument();
    });
  });

  describe("Loading State", () => {
    it("should display loading spinner when isLoading is true", () => {
      render(<MovieGrid movies={[]} isLoading={true} error={null} />);

      expect(screen.getByText("Loading movies...")).toBeInTheDocument();
    });

    it("should display loading animation element", () => {
      const { container } = render(
        <MovieGrid movies={[]} isLoading={true} error={null} />
      );

      const spinner = container.querySelector(".animate-spin");
      expect(spinner).toBeInTheDocument();
      expect(spinner).toHaveClass(
        "rounded-full",
        "border-b-2",
        "border-blue-600"
      );
    });

    it("should display loading in centered container", () => {
      const { container } = render(
        <MovieGrid movies={[]} isLoading={true} error={null} />
      );

      const loadingContainer = container.querySelector(
        ".flex.items-center.justify-center"
      );
      expect(loadingContainer).toBeInTheDocument();
      expect(loadingContainer).toHaveClass("min-h-96");
    });

    it("should not render movies when isLoading is true", () => {
      render(<MovieGrid movies={mockMovies} isLoading={true} error={null} />);

      expect(screen.queryByText("Movie 1")).not.toBeInTheDocument();
      expect(screen.queryByText("Movie 2")).not.toBeInTheDocument();
      expect(screen.getByText("Loading movies...")).toBeInTheDocument();
    });
  });

  describe("Error State", () => {
    it("should display error message when error is provided", () => {
      const error = new Error("Failed to fetch movies");
      render(<MovieGrid movies={[]} isLoading={false} error={error} />);

      expect(screen.getByText("Error loading movies")).toBeInTheDocument();
      expect(screen.getByText("Failed to fetch movies")).toBeInTheDocument();
    });

    it("should display error in centered container", () => {
      const error = new Error("Network error");
      const { container } = render(
        <MovieGrid movies={[]} isLoading={false} error={error} />
      );

      const errorContainer = container.querySelector(
        ".flex.items-center.justify-center"
      );
      expect(errorContainer).toBeInTheDocument();
      expect(errorContainer).toHaveClass("min-h-96");
    });

    it("should display error in red text", () => {
      const error = new Error("Test error");
      const { container } = render(
        <MovieGrid movies={[]} isLoading={false} error={error} />
      );

      const errorElement = container.querySelector(".text-red-600");
      expect(errorElement).toBeInTheDocument();
    });

    it("should not render movies when error is present", () => {
      const error = new Error("Test error");
      render(<MovieGrid movies={mockMovies} isLoading={false} error={error} />);

      expect(screen.queryByText("Movie 1")).not.toBeInTheDocument();
      expect(screen.getByText("Error loading movies")).toBeInTheDocument();
    });

    it("should display error title with semibold font", () => {
      const error = new Error("Test error");
      const { container } = render(
        <MovieGrid movies={[]} isLoading={false} error={error} />
      );

      const errorTitle = container.querySelector(".font-semibold.text-lg");
      expect(errorTitle).toHaveTextContent("Error loading movies");
    });
  });

  describe("State Priority", () => {
    it("should prioritize loading state over error and movies", () => {
      const error = new Error("Test error");
      render(<MovieGrid movies={mockMovies} isLoading={true} error={error} />);

      expect(screen.getByText("Loading movies...")).toBeInTheDocument();
      expect(
        screen.queryByText("Error loading movies")
      ).not.toBeInTheDocument();
      expect(screen.queryByText("Movie 1")).not.toBeInTheDocument();
    });

    it("should prioritize error state over empty movies list", () => {
      const error = new Error("Test error");
      render(<MovieGrid movies={[]} isLoading={false} error={error} />);

      expect(screen.getByText("Error loading movies")).toBeInTheDocument();
      expect(screen.queryByText("No movies found")).not.toBeInTheDocument();
    });

    it("should show empty state when movies are empty, no loading, no error", () => {
      render(<MovieGrid movies={[]} isLoading={false} error={null} />);

      expect(screen.getByText("No movies found")).toBeInTheDocument();
    });
  });

  describe("Grid Layout", () => {
    it("should have responsive grid classes", () => {
      const { container } = render(
        <MovieGrid movies={mockMovies} isLoading={false} error={null} />
      );

      const gridContainer = container.querySelector(".grid");
      expect(gridContainer).toHaveClass("gap-6");
      expect(gridContainer).toHaveClass("grid-cols-1");
      expect(gridContainer).toHaveClass("sm:grid-cols-2");
      expect(gridContainer).toHaveClass("lg:grid-cols-3");
    });
  });

  describe("Single Movie", () => {
    it("should render a single movie correctly", () => {
      render(
        <MovieGrid movies={[mockMovies[0]]} isLoading={false} error={null} />
      );

      expect(screen.getByText("Movie 1")).toBeInTheDocument();
      expect(screen.queryByText("Movie 2")).not.toBeInTheDocument();
      expect(screen.queryByText("Movie 3")).not.toBeInTheDocument();
    });
  });

  describe("Large Movie List", () => {
    it("should render many movies", () => {
      const manyMovies = Array.from({ length: 100 }, (_, i) => ({
        id: i,
        original_title: `Movie ${i}`,
        title: `Movie ${i}`,
        overview: `Overview ${i}`,
        release_date: "01/01/2023",
        poster_path: `https://example.com/${i}.jpg`,
        vote_average: 8.0,
      }));

      const { container } = render(
        <MovieGrid movies={manyMovies} isLoading={false} error={null} />
      );

      const movieCards = container.querySelectorAll(".bg-white.rounded-lg");
      expect(movieCards).toHaveLength(100);
    });
  });

  describe("Props Changes", () => {
    it("should update when movies prop changes", () => {
      const { rerender } = render(
        <MovieGrid movies={[mockMovies[0]]} isLoading={false} error={null} />
      );

      expect(screen.getByText("Movie 1")).toBeInTheDocument();
      expect(screen.queryByText("Movie 2")).not.toBeInTheDocument();

      rerender(
        <MovieGrid movies={mockMovies} isLoading={false} error={null} />
      );

      expect(screen.getByText("Movie 1")).toBeInTheDocument();
      expect(screen.getByText("Movie 2")).toBeInTheDocument();
      expect(screen.getByText("Movie 3")).toBeInTheDocument();
    });

    it("should switch from loading to loaded state", () => {
      const { rerender } = render(
        <MovieGrid movies={[]} isLoading={true} error={null} />
      );

      expect(screen.getByText("Loading movies...")).toBeInTheDocument();

      rerender(
        <MovieGrid movies={mockMovies} isLoading={false} error={null} />
      );

      expect(screen.queryByText("Loading movies...")).not.toBeInTheDocument();
      expect(screen.getByText("Movie 1")).toBeInTheDocument();
    });

    it("should switch from error to loaded state", () => {
      const error = new Error("Initial error");
      const { rerender } = render(
        <MovieGrid movies={[]} isLoading={false} error={error} />
      );

      expect(screen.getByText("Error loading movies")).toBeInTheDocument();

      rerender(
        <MovieGrid movies={mockMovies} isLoading={false} error={null} />
      );

      expect(
        screen.queryByText("Error loading movies")
      ).not.toBeInTheDocument();
      expect(screen.getByText("Movie 1")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle undefined error", () => {
      render(<MovieGrid movies={[]} isLoading={false} error={undefined} />);

      expect(screen.getByText("No movies found")).toBeInTheDocument();
    });

    it("should handle null error explicitly", () => {
      render(<MovieGrid movies={[]} isLoading={false} error={null} />);

      expect(screen.getByText("No movies found")).toBeInTheDocument();
    });

    it("should handle loading with empty movies array", () => {
      render(<MovieGrid movies={[]} isLoading={true} error={null} />);

      expect(screen.getByText("Loading movies...")).toBeInTheDocument();
    });

    it("should handle error with non-empty movies array", () => {
      const error = new Error("Error occurred");
      render(<MovieGrid movies={mockMovies} isLoading={false} error={error} />);

      expect(screen.getByText("Error loading movies")).toBeInTheDocument();
      expect(screen.queryByText("Movie 1")).not.toBeInTheDocument();
    });
  });
});
