import { Component, signal } from '@angular/core';
import { KanbanBoard } from './kanban-board/kanban-board';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [KanbanBoard],
})
export class App {
  protected readonly title = signal('frontend');
}
