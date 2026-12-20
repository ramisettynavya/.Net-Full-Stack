import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ShowService } from '../../services/show';
import { ShowType } from '../../models/show';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  imports: [FormsModule, ShowCard],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class Shows implements OnInit {
  ngOnInit(): void {
  this.getAllShows();
}

  allShows: ShowType[] = [];
  currentShows: ShowType[] = [];
  filteredShows: ShowType[] = [];

  loading = false;
  errorMessage = '';

  searchText = '';

  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  languages: string[] = [];
  genres: string[] = [];

 constructor(
  private showService: ShowService,
  private cdr: ChangeDetectorRef
) {}

  // Fetch all shows
 
getAllShows(): void {

  this.loading = true;
  this.errorMessage = '';

  this.showService.getAllShows().subscribe({

    next: (data) => {

      this.allShows = data;
      this.currentShows = [...data];
      this.filteredShows = [...data];
      console.log('First Show:', data[0]);
console.log('First Show Image:', data[0].image);
console.log('Image URL:', data[0].image?.medium);

      this.languages = [
        ...new Set(data.map(show => show.language).filter((x): x is string => !!x))
      ];

      this.genres = [
        ...new Set(data.flatMap(show => show.genres || []))
      ];

      this.loading = false;

      console.log('Loading:', this.loading);
      console.log('Total Shows:', this.allShows.length);

      this.cdr.detectChanges();
    },

    error: (error) => {

      console.error(error);

      this.errorMessage = 'Unable to fetch TV Shows';
      this.loading = false;

      this.cdr.detectChanges();
    }

  });

}
  // Search shows
  searchShows(): void {

    if (!this.searchText.trim()) {
      this.currentShows = [...this.allShows];
      this.applyFilters();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(this.searchText.trim()).subscribe({

      next: (data) => {

        this.currentShows = data.map(item => item.show);

        this.loading = false;

        this.applyFilters();

      },

      error: (error) => {

        console.error(error);
        this.errorMessage = 'Search failed';
        this.loading = false;

      }

    });

  }

  // Apply filters
  applyFilters(): void {

    this.filteredShows = this.currentShows.filter(show => {

      const languageMatch =
        !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch =
        !this.selectedGenre ||
        show.genres.includes(this.selectedGenre);

      const rating = show.rating?.average;

      let ratingMatch = true;

      if (this.selectedRating === 'excellent') {
        ratingMatch = rating !== null && rating !== undefined && rating >= 8;
      }
      else if (this.selectedRating === 'good') {
        ratingMatch = rating !== null && rating !== undefined &&
          rating >= 6 && rating < 8;
      }
      else if (this.selectedRating === 'average') {
        ratingMatch = rating !== null && rating !== undefined && rating < 6;
      }
      else if (this.selectedRating === 'notrated') {
        ratingMatch = rating === null || rating === undefined;
      }

      const statusMatch =
        !this.selectedStatus ||
        show.status === this.selectedStatus;

      return languageMatch && genreMatch && ratingMatch && statusMatch;

    });

  }

  // Filter shows
  filterShows(): void {
    this.applyFilters();
  }

  // Reset all filters
  resetFilters(): void {

    this.searchText = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';

    this.currentShows = [...this.allShows];
    this.filteredShows = [...this.allShows];

  }

}
