import { Component } from '@angular/core';
import { LoaderService } from './loader.service';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, MatProgressBarModule],
  template: `
    <div
      *ngIf="loader.loading$ | async"
      class="position-fixed top-0 start-0 w-100"
      style="z-index: 2000;"
    >
      <mat-progress-bar mode="indeterminate"></mat-progress-bar>
    </div>
  `,
})
export class LoaderComponent {
  constructor(public loader: LoaderService) {}
}
