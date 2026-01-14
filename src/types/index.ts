export interface Movie {
  id: number;
  original_title: string;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  overview: string;
  casts?: Cast[];
  [key: string]: unknown;
}

export interface Cast {
  id: number;
  name: string;
  character?: string;
  [key: string]: unknown;
}

export interface PaginatedResponse {
  current_page: number;
  data: Movie[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}
