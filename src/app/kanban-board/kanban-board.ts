import { Component, OnInit } from '@angular/core';
import { AsyncPipe, NgForOf, NgIf, NgClass } from '@angular/common';
import { Observable } from 'rxjs';
import { Show } from '../model/show';
import { Contents } from '../service/contents';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [NgForOf, FormsModule, NgIf, AsyncPipe, NgClass],
  templateUrl: './kanban-board.html',
})
export class KanbanBoard implements OnInit {
  status: any = [
    {
      status: 'Interested In',
      background: 'bg-[#F7D9D5] text-[#763F3C]',
      border: 'border-[#763F3C]',
    },
    { status: 'Finished', background: 'bg-[#E6E5E3] text-[#494846]', border: 'border-[#494846]' },
    {
      status: 'In the Middle Of',
      background: 'bg-[#CBE3F7] text-[#264A72]',
      border: 'border-[#264A72]',
    },
    {
      status: 'Keep Up With',
      background: 'bg-[#F2E3B7] text-[#6D5A2A]',
      border: 'border-[#6D5A2A]',
    },
    { status: 'Left', background: 'bg-[#D7E6DD] text-[#355C46]', border: 'border-[#355C46]' },
  ];
  shows$!: Observable<Show[]>;
  draggedShow!: Show;

  newTitle = '';
  newStatus: string = this.status[0].status;
  newDemographic = 'Shoujosei';

  getDemographicColorClass(show: Show): string {
    if (show.demographic === 'Shoujosei') {
      return 'bg-pink-500';
    }
    if (show.demographic === 'Shoneinen') {
      return 'bg-blue-500';
    }
    return 'bg-gray-300';
  }

  getStatusDemographicStats(shows: Show[], statusName: string) {
    const statusShows = shows.filter((show) => show.status === statusName);
    const shoujoseiCount = statusShows.filter((show) => show.demographic === 'Shoujosei').length;
    const shoneinenCount = statusShows.filter((show) => show.demographic === 'Shoneinen').length;
    const shoujoseiPct = statusShows.length
      ? Math.round((shoujoseiCount / statusShows.length) * 100)
      : 0;
    const shoneinenPct = statusShows.length
      ? Math.round((shoneinenCount / statusShows.length) * 100)
      : 0;

    return {
      shoujoseiCount,
      shoneinenCount,
      shoujoseiPct,
      shoneinenPct,
    };
  }

  constructor(public showService: Contents) {}

  ngOnInit(): void {
    this.showService.loadShows();
    this.shows$ = this.showService.getShows();
  }

  addShow() {
    if (!this.newTitle.trim()) return;

    this.showService.addShow({
      id: 0,
      content: this.newTitle,
      status: this.newStatus,
      demographic: this.newDemographic,
    });

    this.newTitle = '';
  }

  deleteShow(id: number) {
    this.showService.deleteShow(id).subscribe({
      next: () => {
        this.showService.loadShows();
      },
      error: (err) => {
        console.error('There was an error!', err);
      },
    });
  }

  onDragStart(show: Show) {
    this.draggedShow = show;
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(newStatus: string) {
    if (!this.draggedShow || this.draggedShow.status === newStatus) return;

    this.showService.editStatus(this.draggedShow.id, newStatus).subscribe(() => {
      this.showService.loadShows();
    });

    this.draggedShow = undefined!;
  }
}
