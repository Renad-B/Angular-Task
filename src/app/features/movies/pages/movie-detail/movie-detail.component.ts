import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { MovieDetails } from '../../models/movie.models';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss'],
})
export class MovieDetailComponent {
  movie?: MovieDetails;

  constructor(
    private route: ActivatedRoute,
    private movies: MovieService,
    private router: Router
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.movies.getMovieDetails(id).subscribe({
        next: (m) => (this.movie = m),
        error: (err) => {
          console.error(`Failed to fetch movie details for ID ${id}:`, err);
          alert('Failed to load movie details. Please try again later.');
        },
      });
    }
  }

  img(path: string | null, size: string = 'w500'): string {
    return this.movies.imageUrl(path, size);
  }

  goBack(): void {
    this.router.navigate(['/movies']);
  }
}
