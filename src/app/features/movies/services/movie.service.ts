import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  TmdbPagedResponse,
  MovieBrief,
  MovieDetails,
} from '../models/movie.models';
import { environment } from '../../../../environments/environment.development';
import { catchError, of, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient) {}

  discoverMovies(page = 1) {
    return this.http
      .get<TmdbPagedResponse<MovieBrief>>(
        `${this.base}/discover/movie?api_key=${environment.apiKey}&page=${page}`
      )
      .pipe(
        catchError((err) => {
          console.error('Error fetching movies:', err);
          return of({ page, results: [], total_pages: 0, total_results: 0 });
        })
      );
  }

  searchMovies(query: string, page = 1) {
    return this.http
      .get<TmdbPagedResponse<MovieBrief>>(
        `${this.base}/search/movie?api_key=${environment.apiKey}&query=${query}&page=${page}`
      )
      .pipe(
        catchError((err) => {
          console.error('Error searching movies:', err);
          return of({ page, results: [], total_pages: 0, total_results: 0 });
        })
      );
  }

  getMovieDetails(id: number) {
    return this.http
      .get<MovieDetails>(
        `${this.base}/movie/${id}?api_key=${environment.apiKey}`
      )
      .pipe(
        catchError((err) => {
          console.error(`Error fetching movie details for ID ${id}:`, err);
          return throwError(() => new Error('Failed to fetch movie details.'));
        })
      );
  }

  imageUrl(path: string | null, size: string = 'w500'): string {
    return path
      ? `${environment.tmdbImageBase}/${size}${path}`
      : 'assets/placeholder.svg';
  }
}
