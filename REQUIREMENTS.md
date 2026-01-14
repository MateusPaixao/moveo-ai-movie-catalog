# Frontend Engineer Assignment

Your objective is to build a small project—a movie catalog where users can check movies, search, and view details. The project will be a client-side only - single page application that solely relies on a **static JSON data source** for its content.

### 🛠️ Required Technologies

This assignment must be built using the following technologies:

- **React**
- **Tailwind CSS**
- **Javascript/TypeScript**

---

## 💡 Description

The application must consume data from the following static, paginated endpoint:

- **Data Source URL:** `https://jsonfakery.com/movies/paginated`

This endpoint returns a pre-defined set of movie data in pages. **Since the data is static and not a true API, all Search and most Detail requirements must be handled client-side.**

Let's describe the three typical user flows inside the application:

### 1. Browse Movies

When users visit the application, they should initially load data from the data source URL. Each movie in the list must display the following information using the corresponding JSON fields:

- **Poster** (`poster_path` URL)
- **Title** (`original_title`)
- **Year of release** (The year extracted from `release_date`, e.g., '2023')
- **Vote average** (`vote_average`)
- **Overview** (`overview`)

---

### 2. Search for Movies (Client-Side)

The search function **must be implemented entirely on the client-side** after fetching data, as the static endpoint does not support searching.

When users type into the search box:

1. **Load All Data:** Ensure all pages from the data source URL are fetched and available locally.
2. **Filter:** Filter the complete, local dataset based on the user's input (matching part of the movie's **Title** (`original_title`)).
3. **Display:** Display the filtered results.

---

### 3. View Movie Details

When a user clicks on a movie in the list, the item should expand **in place** using a performant animation to show extra information.

The extra pieces of information to be displayed are based on the available data fields in the JSON for each movie object:

- **Cast List** (Use the nested `casts` array. Display the `name` of the main cast members, perhaps limiting this list for readability.)

---

## ⚙️ Requirements

You will need to provide a working prototype using **React** and **Tailwind CSS**.

The minimum requirements are:

- Users should be able to browse through the initial movie list
- Users should be able to search for movies by typing into a textbox, with filtering happening **client-side** on the complete dataset (based on `original_title`).
- Users should be able to click on a movie to view more info about it.
- Clicking on it should **expand** the item to fit the extra information, including the **Cast List**.
- Clicking on it again should return it to its normal state.
- You are encouraged to **test your code**.

### Evaluation Criteria

Your solution will be judged based on its **performance, structure, and coding practices** used, particularly how you handle client-side data management for the search and scrolling requirements.
