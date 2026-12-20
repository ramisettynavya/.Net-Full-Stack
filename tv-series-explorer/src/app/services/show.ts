
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ShowType } from '../models/show';
import { EpisodeType } from '../models/episode';

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private apiUrl = 'https://api.tvmaze.com';

  constructor(private http: HttpClient) {}

  getAllShows(): Observable<ShowType[]> {
    return this.http.get<ShowType[]>(`${this.apiUrl}/shows?page=0`);
  }

  getShowById(id: number): Observable<ShowType> {
    return this.http.get<ShowType>(`${this.apiUrl}/shows/${id}`);
  }

  searchShows(name: string): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/search/shows?q=${encodeURIComponent(name)}`
  );
}

  getEpisodesByShowId(id: number): Observable<EpisodeType[]> {
    return this.http.get<EpisodeType[]>(
      `${this.apiUrl}/shows/${id}/episodes`
    );
  }
}
