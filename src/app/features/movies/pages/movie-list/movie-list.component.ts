import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

// Angular Material imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { MovieBrief, TmdbPagedResponse } from '../../models/movie.models';
import { MovieService } from '../../services/movie.service';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-movie-list',
  standalone: true,  
  imports: [
    CommonModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule, 
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent {
  movies: MovieBrief[] = [];
  page = 1;
  query = '';

  constructor(private moviesApi: MovieService,  private auth: AuthService, private router: Router) {
    this.fetch();
  }

  img(path: string | null) {
    return this.moviesApi.imageUrl(path);
  }

  fetch(reset = true) {
    const obs = this.query
      ? this.moviesApi.searchMovies(this.query, this.page)
      : this.moviesApi.discoverMovies(this.page);
  
    obs.subscribe({
      next: (res) => {
        this.movies = reset ? res.results : this.movies.concat(res.results);
      },
      error: (err) => {
        console.error('API error:', err);
        this.movies = []; 
        alert('Failed to load movies. Please try again later.');
      }
    });
  }
  onSearch(q: string) {
    this.query = q.trim();
    this.page = 1;
    this.fetch(true);
  }

  reload() {
    this.page = 1;
    this.fetch(true);
  }

  loadMore() {
    this.page++;
    this.fetch(false);
  }
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
