import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Task interface must match parent
interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-child-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './child-task.component.html'
})
export class ChildTaskComponent {
  // Receive task signal from parent
  @Input() task!: any; // Signal<Task>

  // Event emitter to notify parent of task deletion
  @Output() deleteTask = new EventEmitter<number>();

  // Update the task title reactively
  updateTitle(newTitle: string) {
    this.task.update((t: any) => ({ ...t, title: newTitle }));
  }

  // Toggle task completion reactively
  toggleCompleted() {
    this.task.update((t: { completed: any; }) => ({ ...t, completed: !t.completed }));
  }
}
