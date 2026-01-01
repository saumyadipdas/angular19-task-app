import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child-task-2',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="border: 1px solid #ccc; padding: 10px; margin-top: 10px;">
      <h4>Child Task Component</h4>
      
      <!-- Display task passed from parent -->
      <p>Task: {{ task.title }}</p>
      <p>Completed: {{ task.completed }}</p>
      
      <!-- Allow editing -->
      <input [(ngModel)]="task.title" placeholder="Edit title" />
      <input type="checkbox" [(ngModel)]="task.completed" /> Completed

      <!-- Emit delete event -->
      <button (click)="onDelete()">Delete from Parent</button>
    </div>
  `
})
export class ChildTask2Component {
  @Input() task: any;             // Receive task from parent
  @Output() deleteTask = new EventEmitter<any>(); // Send event to parent

  onDelete() {
    this.deleteTask.emit(this.task); // Notify parent
  }
}

