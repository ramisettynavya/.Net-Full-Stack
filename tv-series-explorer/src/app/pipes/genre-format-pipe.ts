
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genreFormat'
})
export class GenreFormatPipe implements PipeTransform {

  transform(genres: string[]): string {

    if (!genres || genres.length === 0) {
      return 'No Genres';
    }

    return genres.join(' | ');
  }
}
