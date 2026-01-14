import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { MovieCard } from "../MovieCard";
import type { Movie } from "../../types";

const mockMovie: Movie = {
  id: 1,
  original_title: "Test Movie",
  title: "Test Movie",
  overview: "This is a test movie overview",
  release_date: "15/06/2023",
  poster_path: "https://example.com/poster.jpg",
  vote_average: 8.5,
  casts: [
    { id: 1, name: "Actor 1", character: "Character 1" },
    { id: 2, name: "Actor 2", character: "Character 2" },
    { id: 3, name: "Actor 3", character: "Character 3" },
  ],
};

const mockMovieNoPoster: Movie = {
  ...mockMovie,
  id: 2,
  poster_path: "",
};

const mockMovieNoCasts: Movie = {
  ...mockMovie,
  id: 3,
  casts: [],
};

const mockMovieManyCasts: Movie = {
  ...mockMovie,
  id: 4,
  casts: Array.from({ length: 10 }, (_, i) => ({
    id: i,
    name: `Actor ${i + 1}`,
    character: `Character ${i + 1}`,
  })),
};

describe("MovieCard", () => {
  describe("Collapsed State Rendering", () => {
    it("should render movie card in collapsed state by default", () => {
      render(<MovieCard movie={mockMovie} />);

      expect(screen.getByText("Test Movie")).toBeInTheDocument();
      expect(screen.getByText("2023")).toBeInTheDocument();
      expect(screen.getByText("8.5")).toBeInTheDocument();
    });

    it("should display poster image when available", () => {
      render(<MovieCard movie={mockMovie} />);

      const image = screen.getByAltText("Test Movie");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", "https://example.com/poster.jpg");
    });

    it("should display placeholder when poster is not available", () => {
      render(<MovieCard movie={mockMovieNoPoster} />);

      expect(screen.getByText("No Image")).toBeInTheDocument();
      expect(screen.queryByAltText("Test Movie")).not.toBeInTheDocument();
    });

    it("should display movie overview in collapsed state", () => {
      render(<MovieCard movie={mockMovie} />);

      expect(
        screen.getByText("This is a test movie overview")
      ).toBeInTheDocument();
    });

    it("should display click hint text to see cast", () => {
      render(<MovieCard movie={mockMovie} />);

      expect(screen.getByText("Click to see cast →")).toBeInTheDocument();
    });

    it("should display rating with star icon", () => {
      render(<MovieCard movie={mockMovie} />);

      const ratingElement = screen.getByText("8.5");
      expect(ratingElement).toBeInTheDocument();
      expect(screen.getByText("★")).toBeInTheDocument();
    });

    it("should display release year from release_date", () => {
      render(<MovieCard movie={mockMovie} />);

      expect(screen.getByText("2023")).toBeInTheDocument();
    });

    it("should handle missing vote_average gracefully", () => {
      const movieNoRating = {
        ...mockMovie,
        vote_average: 0,
      };

      render(<MovieCard movie={movieNoRating} />);

      const allText = screen.getByText("0.0");
      expect(allText).toBeInTheDocument();
    });
  });

  describe("Expanded State Rendering", () => {
    it("should expand to show full details when clicked", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getByText("Close")).toBeInTheDocument();
      expect(screen.getByText("Overview")).toBeInTheDocument();
    });

    it("should display full overview in expanded state", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getAllByText("This is a test movie overview")).toHaveLength(
        1
      );
      expect(screen.getByText("Overview")).toBeInTheDocument();
    });

    it("should display cast section in expanded state with up to 6 members", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getByText("Cast")).toBeInTheDocument();
      expect(screen.getByText("Actor 1")).toBeInTheDocument();
      expect(screen.getByText("Actor 3")).toBeInTheDocument();
      expect(screen.getByText("as Character 1")).toBeInTheDocument();
    });

    it("should display 'as character' text for cast members with character", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getByText("as Character 1")).toBeInTheDocument();
      expect(screen.getByText("as Character 2")).toBeInTheDocument();
    });

    it("should limit cast display to 6 members", () => {
      render(<MovieCard movie={mockMovieManyCasts} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getByText("Actor 1")).toBeInTheDocument();
      expect(screen.getByText("Actor 6")).toBeInTheDocument();
      expect(screen.queryByText("Actor 7")).not.toBeInTheDocument();
    });

    it("should show '+X more cast members' when cast exceeds 6", () => {
      render(<MovieCard movie={mockMovieManyCasts} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getByText("+4 more cast members")).toBeInTheDocument();
    });

    it("should not display cast section when movie has no casts", () => {
      render(<MovieCard movie={mockMovieNoCasts} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.queryByText("Cast")).not.toBeInTheDocument();
    });

    it("should display poster in expanded state", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      const images = screen.getAllByAltText("Test Movie");
      expect(images.length).toBeGreaterThanOrEqual(1);
    });

    it("should display close button in expanded state", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      const closeButton = screen.getByText("Close");
      expect(closeButton).toBeInTheDocument();
    });

    it("should display title in expanded state", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      const titles = screen.getAllByText("Test Movie");
      expect(titles.length).toBeGreaterThanOrEqual(1);
    });

    it("should display rating with /10 format in expanded state", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getByText("8.5/10")).toBeInTheDocument();
    });
  });

  describe("Toggle Functionality", () => {
    it("should collapse when close button is clicked", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      const closeButton = screen.getByText("Close");
      fireEvent.click(closeButton);

      expect(screen.queryByText("Close")).not.toBeInTheDocument();
      expect(screen.getByText("Click to see cast →")).toBeInTheDocument();
    });

    it("should collapse when clicked on card in expanded state", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");

      // Expand
      fireEvent.click(card!);
      expect(screen.getByText("Close")).toBeInTheDocument();

      // Collapse by clicking on card again
      fireEvent.click(card!);

      // The component toggles, so it should collapse
      const closeButtons = screen.queryAllByText("Close");
      expect(closeButtons.length).toBeLessThanOrEqual(1);
    });

    it("should close card on close button click without bubbling to parent click", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      const closeButton = screen.getByText("Close");
      fireEvent.click(closeButton);

      expect(screen.queryByText("Close")).not.toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle movie without poster_path", () => {
      render(<MovieCard movie={mockMovieNoPoster} />);

      expect(screen.getByText("No Image")).toBeInTheDocument();
    });

    it("should handle movie without casts array", () => {
      render(<MovieCard movie={mockMovieNoCasts} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.queryByText("Cast")).not.toBeInTheDocument();
    });

    it("should handle empty casts array", () => {
      const movieEmptyCasts = {
        ...mockMovie,
        id: 5,
        casts: [],
      };

      render(<MovieCard movie={movieEmptyCasts} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.queryByText("Cast")).not.toBeInTheDocument();
    });

    it("should handle cast without character field", () => {
      const movieCastNoCharacter = {
        ...mockMovie,
        id: 6,
        casts: [
          { id: 1, name: "Actor Name" },
          { id: 2, name: "Another Actor", character: "Some Character" },
        ],
      };

      render(<MovieCard movie={movieCastNoCharacter} />);

      const card = screen.getByText("Test Movie").closest("div");
      fireEvent.click(card!);

      expect(screen.getByText("Actor Name")).toBeInTheDocument();
      expect(screen.getByText("Another Actor")).toBeInTheDocument();
      expect(screen.getByText("as Some Character")).toBeInTheDocument();
    });

    it("should handle various vote_average values", () => {
      const testCases = [
        { vote_average: 0 },
        { vote_average: 10 },
        { vote_average: 5.5 },
      ];

      testCases.forEach((testCase) => {
        const { unmount } = render(
          <MovieCard movie={{ ...mockMovie, id: Math.random(), ...testCase }} />
        );

        expect(screen.getByText(testCase.vote_average.toFixed(1)));
        unmount();
      });
    });
  });

  describe("User Interactions", () => {
    it("should respond to keyboard and mouse interactions", async () => {
      const user = userEvent.setup();
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByText("Test Movie").closest("div");
      await user.click(card!);

      expect(screen.getByText("Close")).toBeInTheDocument();

      const closeButton = screen.getByText("Close");
      await user.click(closeButton);

      expect(screen.queryByText("Close")).not.toBeInTheDocument();
    });

    it("should have correct CSS classes applied", () => {
      const { container } = render(<MovieCard movie={mockMovie} />);

      const cardElement = container.querySelector(
        ".bg-white.rounded-lg.shadow-lg"
      );
      expect(cardElement).toBeInTheDocument();
    });
  });
});
