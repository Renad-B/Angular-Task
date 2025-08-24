import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieListComponent } from './pages/movie-list/movie-list.component';
import { MovieDetailComponent } from './pages/movie-detail/movie-detail.component';
import { movieDetailsResolver } from './resolvers/movie-details.resolver';

const routes: Routes = [
  { path: '', component: MovieListComponent },
  {
    path: ':id',
    component: MovieDetailComponent,
    resolve: { movie: movieDetailsResolver },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MoviesRoutingModule {}
