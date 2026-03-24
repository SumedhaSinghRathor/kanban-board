import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Show } from '../model/show';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Contents {
  private apiUrl = 'http://localhost:3000/content';
  private shows: Show[] = [];
  private showsSubject = new BehaviorSubject<Show[]>([])

  constructor(private http: HttpClient) {}

  loadShows() {
    this.http.get<Show[]>(this.apiUrl)
      .subscribe(shows => this.showsSubject.next(shows));
  }

  getShows(): Observable<Show[]> {
    return this.showsSubject.asObservable();
  }

  addShow(show: Show) {
    this.http.post<Show>(this.apiUrl, show)
      .pipe(
        tap(newShow => {
          const current = this.showsSubject.value;
          this.showsSubject.next([...current, newShow]);
        })
      )
      .subscribe();
  }

  deleteShow(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }

  editStatus(id: number, status: string): Observable<Show> {
    return this.http.patch<Show>(`${this.apiUrl}/${id}`, { status })
  }
}
