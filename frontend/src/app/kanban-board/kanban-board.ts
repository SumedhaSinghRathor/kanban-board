import { Component } from '@angular/core';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-kanban-board',
  imports: [NgForOf],
  templateUrl: './kanban-board.html',
})
export class KanbanBoard {
  status: string[] = ['Interested In', 'Finished', 'In the Middle Of', 'Keep Up With', 'Left'];
}
