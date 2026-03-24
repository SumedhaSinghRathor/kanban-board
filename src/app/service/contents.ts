import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Show } from '../model/show';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Contents {
  private apiUrl = 'http://localhost:3000/content';

  constructor(private http: HttpClient) {}

  getShows(): Observable<Show[]> {
    return this.http.get<Show[]>(this.apiUrl);
  }

  getShow(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.apiUrl}/${id}`);
  }
}
