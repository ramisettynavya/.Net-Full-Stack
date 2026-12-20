
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ShowService } from '../../services/show'; 
import { ShowType } from '../../models/show';

import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-show-details',
  imports: [
    RouterLink,
    DatePipe,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css'
})
export class ShowDetails implements OnInit {

  show!: ShowType;

  loading = false;
  errorMessage = '';

  showId!: number;

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService
  ) {}

  ngOnInit(): void {

    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    this.getShowDetails();

  }

  getShowDetails(): void {

    this.loading = true;

    this.showService.getShowById(this.showId).subscribe({

      next: (data) => {

        this.show = data;

        this.loading = false;

      },

      error: (error) => {

        console.error(error);

        this.errorMessage = 'Unable to fetch show details';

        this.loading = false;

      }

    });

  }

}
