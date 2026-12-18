import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovieCard } from './pages/movie-card/movie-card';

@Component({
  imports: [RouterOutlet,MovieCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('movie-booking-app');
}
