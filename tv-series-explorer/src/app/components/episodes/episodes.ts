
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

import { ShowService } from '../../services/show';
import { EpisodeType } from '../../models/episode';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  imports: [
    RouterLink,
    FormsModule,
    DatePipe,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class Episodes implements OnInit {

  showId!: number;

  episodes: EpisodeType[] = [];
  filteredEpisodes: EpisodeType[] = [];

  seasons: number[] = [];
  selectedSeason = '';

  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService
  ) {}

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));
    this.getEpisodes();
  }

  getEpisodes(): void {
    this.loading = true;

    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: (data) => {
        this.episodes = data;
        this.filteredEpisodes = [...data];

        this.seasons = [
          ...new Set(data.map(episode => episode.season))
        ].sort((a, b) => a - b);

        this.loading = false;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Unable to fetch episodes';
        this.loading = false;
      }
    });
  }

  filterEpisodes(): void {
    if (this.selectedSeason === '') {
      this.filteredEpisodes = [...this.episodes];
    } else {
      this.filteredEpisodes = this.episodes.filter(
        episode => episode.season === Number(this.selectedSeason)
      );
    }
  }

  resetFilter(): void {
    this.selectedSeason = '';
    this.filteredEpisodes = [...this.episodes];
  }
}
