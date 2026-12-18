import { Component } from '@angular/core';
import { movies } from '../../models/MovieModel'; 
import { MovieType } from '../../types/MovieType';
import { CommonModule, CurrencyPipe, DatePipe, DecimalPipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { AppMovieHighlight } from '../../directives/appMovieHighlight/app-movie-highlight';
import { TrendingMovie } from '../../directives/appTrendingMovie/app-trending-movie';
@Component({
  imports: [CommonModule,NgClass,NgStyle,AppMovieHighlight,TrendingMovie,UpperCasePipe,CurrencyPipe,DatePipe,DecimalPipe
  ],
  selector: 'app-movie-card',
  styleUrl: './movie-card.css',
  templateUrl: './movie-card.html',
})
export class MovieCard {
  allmovies:MovieType[]=movies;
}
