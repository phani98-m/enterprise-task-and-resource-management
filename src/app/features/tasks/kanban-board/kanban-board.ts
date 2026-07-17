import { Component } from '@angular/core';
import {
  CdkDragDrop,
  DragDropModule,
  transferArrayItem
} from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({selector: 'app-kanban-board',
  standalone: true, 
  imports: [CommonModule, DragDropModule, MatCardModule  ],
  templateUrl: './kanban-board.html',styleUrl: './kanban-board.css'})
export class KanbanBoard {

  todo = [
    { id: 1, name: 'Design UI' }
  ];

  inProgress = [
    { id: 2, name: 'Develop API' }
  ];

  blocked = [
    { id: 3, name: 'Dependency Issue' }
  ];

  completed = [
    { id: 4, name: 'Requirement Analysis' }
  ];

  drop(event: CdkDragDrop<any[]>) {

    if (
      event.previousContainer !==
      event.container
    ) {

      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
  }

}

