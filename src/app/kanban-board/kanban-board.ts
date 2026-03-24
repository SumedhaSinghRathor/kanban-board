import { Component, OnInit } from '@angular/core';
import { NgForOf } from '@angular/common';
import { Observable } from 'rxjs';
import { Show } from '../model/show';
import { Contents } from '../service/contents';

@Component({
  selector: 'app-kanban-board',
  imports: [NgForOf],
  templateUrl: './kanban-board.html',
})
export class KanbanBoard implements OnInit {
  status: string[] = ['Interested In', 'Finished', 'In the Middle Of', 'Keep Up With', 'Left'];
  shows$!: Observable<Show[]>;

  constructor(public showService: Contents) {}

  ngOnInit(): void {
    this.shows$ = this.showService.getShows();
  }
}
