
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ShowType } from '../../models/show';

import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-card',
  imports: [
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],
  templateUrl: './show-card.html',
  styleUrl: './show-card.css'
})
export class ShowCard {

  @Input() show!: ShowType;

}
