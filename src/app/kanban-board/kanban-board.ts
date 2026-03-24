import { Component, OnInit } from '@angular/core';
import { AsyncPipe, NgForOf, NgIf } from '@angular/common';
import { Observable } from 'rxjs';
import { Show } from '../model/show';
import { Contents } from '../service/contents';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [NgForOf, FormsModule, NgIf, AsyncPipe],
  templateUrl: './kanban-board.html',
})
export class KanbanBoard implements OnInit {
  status: string[] = ['Interested In', 'Finished', 'In the Middle Of', 'Keep Up With', 'Left'];
  shows$!: Observable<Show[]>;

  newTitle = '';
  newStatus: string = this.status[0];

  constructor(public showService: Contents) {}

  ngOnInit(): void {
    this.showService.loadShows()
    this.shows$ = this.showService.getShows()
  }

  addShow() {
    if (!this.newTitle.trim()) return;

    this.showService.addShow({
      id: 0,
      content: this.newTitle,
      status: this.newStatus
    })

    this.newTitle = ''
  }

  deleteShow(id: number) {this.showService.deleteShow(id).subscribe({next: () => {
    // 'Delete successful';
  }, error: (err) => {
    console.error('There was an error!', err);
  }})}
}
