import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { SearchBar } from "../SearchBar";

describe("SearchBar", () => {
  describe("Rendering", () => {
    it("should render search input field", () => {
      render(
        <SearchBar searchTerm="" onSearchChange={() => {}} resultCount={0} />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");
      expect(input).toBeInTheDocument();
    });

    it("should render search icon", () => {
      const { container } = render(
        <SearchBar searchTerm="" onSearchChange={() => {}} resultCount={0} />
      );

      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should display search term value in input", () => {
      render(
        <SearchBar
          searchTerm="The Matrix"
          onSearchChange={() => {}}
          resultCount={2}
        />
      );

      const input = screen.getByDisplayValue("The Matrix");
      expect(input).toBeInTheDocument();
    });

    it("should not display result count when search term is empty", () => {
      render(
        <SearchBar searchTerm="" onSearchChange={() => {}} resultCount={5} />
      );

      expect(screen.queryByText(/Found/)).not.toBeInTheDocument();
    });
  });

  describe("Result Count Display", () => {
    it("should display result count when search term is not empty", () => {
      render(
        <SearchBar
          searchTerm="test"
          onSearchChange={() => {}}
          resultCount={5}
        />
      );

      expect(screen.getByText(/Found/)).toBeInTheDocument();
      expect(screen.getByText("5")).toBeInTheDocument();
      expect(screen.getByText(/movie/)).toBeInTheDocument();
    });

    it("should use singular 'movie' when result count is 1", () => {
      render(
        <SearchBar
          searchTerm="test"
          onSearchChange={() => {}}
          resultCount={1}
        />
      );

      const countText = screen.getByText(/Found/);
      expect(countText).toBeInTheDocument();
      expect(countText.parentElement?.textContent).toMatch(/1\s+movie$/);
    });

    it("should use plural 'movies' when result count is not 1", () => {
      render(
        <SearchBar
          searchTerm="test"
          onSearchChange={() => {}}
          resultCount={2}
        />
      );

      const countText = screen.getByText(/Found/);
      expect(countText).toBeInTheDocument();
      expect(countText.parentElement?.textContent).toMatch(/2\s+movies/);
    });

    it("should display zero results correctly", () => {
      render(
        <SearchBar
          searchTerm="test"
          onSearchChange={() => {}}
          resultCount={0}
        />
      );

      expect(screen.getByText("0")).toBeInTheDocument();
      expect(screen.getByText(/movies/)).toBeInTheDocument();
    });

    it("should handle large result counts", () => {
      render(
        <SearchBar
          searchTerm="test"
          onSearchChange={() => {}}
          resultCount={9999}
        />
      );

      expect(screen.getByText("9999")).toBeInTheDocument();
    });
  });

  describe("Input Interaction", () => {
    it("should call onSearchChange when input value changes", () => {
      const handleSearchChange = jest.fn();
      render(
        <SearchBar
          searchTerm=""
          onSearchChange={handleSearchChange}
          resultCount={0}
        />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");
      fireEvent.change(input, { target: { value: "Inception" } });

      expect(handleSearchChange).toHaveBeenCalledWith("Inception");
    });

    it("should call onSearchChange multiple times with each keystroke", () => {
      const handleSearchChange = jest.fn();
      render(
        <SearchBar
          searchTerm=""
          onSearchChange={handleSearchChange}
          resultCount={0}
        />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");

      fireEvent.change(input, { target: { value: "T" } });
      expect(handleSearchChange).toHaveBeenCalledWith("T");

      fireEvent.change(input, { target: { value: "Th" } });
      expect(handleSearchChange).toHaveBeenCalledWith("Th");

      fireEvent.change(input, { target: { value: "The" } });
      expect(handleSearchChange).toHaveBeenCalledWith("The");

      expect(handleSearchChange).toHaveBeenCalledTimes(3);
    });

    it("should handle clearing the search input", () => {
      const handleSearchChange = jest.fn();
      render(
        <SearchBar
          searchTerm="test"
          onSearchChange={handleSearchChange}
          resultCount={5}
        />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");
      fireEvent.change(input, { target: { value: "" } });

      expect(handleSearchChange).toHaveBeenCalledWith("");
    });

    it("should handle special characters in search input", () => {
      const handleSearchChange = jest.fn();
      render(
        <SearchBar
          searchTerm=""
          onSearchChange={handleSearchChange}
          resultCount={0}
        />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");
      fireEvent.change(input, { target: { value: "Back to the Future!" } });

      expect(handleSearchChange).toHaveBeenCalledWith("Back to the Future!");
    });

    it("should handle spaces and numbers in search input", () => {
      const handleSearchChange = jest.fn();
      render(
        <SearchBar
          searchTerm=""
          onSearchChange={handleSearchChange}
          resultCount={0}
        />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");
      fireEvent.change(input, { target: { value: "2001 A Space Odyssey" } });

      expect(handleSearchChange).toHaveBeenCalledWith("2001 A Space Odyssey");
    });
  });

  describe("User Event Simulation", () => {
    it("should handle user typing with userEvent", async () => {
      const user = userEvent.setup();
      const handleSearchChange = jest.fn();
      render(
        <SearchBar
          searchTerm=""
          onSearchChange={handleSearchChange}
          resultCount={0}
        />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");
      await user.type(input, "Matrix");

      expect(handleSearchChange).toHaveBeenCalledWith("M");
      expect(handleSearchChange).toHaveBeenCalledWith("a");
      expect(handleSearchChange).toHaveBeenCalledWith("t");
      expect(handleSearchChange).toHaveBeenCalledWith("r");
      expect(handleSearchChange).toHaveBeenCalledWith("i");
      expect(handleSearchChange).toHaveBeenCalledWith("x");
      expect(handleSearchChange).toHaveBeenCalledTimes(6);
    });

    it("should handle focus and blur events", async () => {
      const user = userEvent.setup();
      render(
        <SearchBar searchTerm="" onSearchChange={() => {}} resultCount={0} />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");

      await user.click(input);
      expect(input).toHaveFocus();

      await user.tab();
      expect(input).not.toHaveFocus();
    });
  });

  describe("Accessibility", () => {
    it("should have accessible input field", () => {
      const { container } = render(
        <SearchBar searchTerm="" onSearchChange={() => {}} resultCount={0} />
      );

      const input = container.querySelector("input");
      expect(input).toHaveAttribute("type", "text");
      expect(input).toHaveAttribute("placeholder", "Search movies by title...");
    });

    it("should have proper styling classes", () => {
      const { container } = render(
        <SearchBar searchTerm="" onSearchChange={() => {}} resultCount={0} />
      );

      const inputWrapper = container.querySelector(".relative");
      expect(inputWrapper).toBeInTheDocument();

      const input = container.querySelector("input");
      expect(input).toHaveClass("w-full", "px-4", "py-3");
    });
  });

  describe("Props Changes", () => {
    it("should update when searchTerm prop changes", () => {
      const { rerender } = render(
        <SearchBar
          searchTerm="initial"
          onSearchChange={() => {}}
          resultCount={0}
        />
      );

      expect(screen.getByDisplayValue("initial")).toBeInTheDocument();

      rerender(
        <SearchBar
          searchTerm="updated"
          onSearchChange={() => {}}
          resultCount={0}
        />
      );

      expect(screen.getByDisplayValue("updated")).toBeInTheDocument();
    });

    it("should update when resultCount prop changes", () => {
      const { rerender } = render(
        <SearchBar
          searchTerm="test"
          onSearchChange={() => {}}
          resultCount={5}
        />
      );

      expect(screen.getByText("5")).toBeInTheDocument();

      rerender(
        <SearchBar
          searchTerm="test"
          onSearchChange={() => {}}
          resultCount={10}
        />
      );

      expect(screen.getByText("10")).toBeInTheDocument();
      expect(screen.queryByText("5")).not.toBeInTheDocument();
    });

    it("should update when onSearchChange callback changes", () => {
      const handler1 = jest.fn();
      const handler2 = jest.fn();

      const { rerender } = render(
        <SearchBar searchTerm="" onSearchChange={handler1} resultCount={0} />
      );

      const input = screen.getByPlaceholderText("Search movies by title...");
      fireEvent.change(input, { target: { value: "test" } });

      expect(handler1).toHaveBeenCalledWith("test");
      expect(handler2).not.toHaveBeenCalled();

      rerender(
        <SearchBar searchTerm="" onSearchChange={handler2} resultCount={0} />
      );

      fireEvent.change(input, { target: { value: "new" } });

      expect(handler2).toHaveBeenCalledWith("new");
    });
  });
});
