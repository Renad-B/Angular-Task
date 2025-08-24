export interface MovieBrief {
  id: number;
  title: string;
  poster_path: string | null;
}

export interface MovieDetails extends MovieBrief {
  overview: string;
  genres: { id: number; name: string }[];
  release_date: string; 
  runtime: number;      
}

export interface TmdbPagedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}
