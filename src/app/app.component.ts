import { Component } from '@angular/core';
import { AuthService } from './core/auth/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-task';
  constructor(private auth: AuthService) {
    // Clear any existing login info for testing
    localStorage.removeItem('app_token');
    localStorage.removeItem('app_refresh');

    // Reset AuthService state
    this.auth.logout();
  }
}
