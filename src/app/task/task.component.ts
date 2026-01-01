import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  isEditing?: boolean; // For edit mode
}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task.component.html',
})
export class TaskComponent {
  // Tasks stored as a signal
  tasks = signal<Task[]>([]);
  taskTitle = signal('');

  // Computed signal for completed tasks count
  completedCount = computed(() =>
    this.tasks().filter(t => t.completed).length
  );

  // --- CRUD Operations ---

  // Create new task
  addTask() {
    if (!this.taskTitle().trim()) return;

    this.tasks.update((list) => [
      ...list,
      { id: Date.now(), title: this.taskTitle(), completed: false },
    ]);

    this.taskTitle.set('');
  }

  // Toggle completed
  toggleTask(id: number) {
    this.tasks.update((list) =>
      list.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  // Delete task
  deleteTask(id: number) {
    this.tasks.update((list) => list.filter((t) => t.id !== id));
  }

  // Enable edit mode
  editTask(id: number) {
    this.tasks.update((list) =>
      list.map((t) =>
        t.id === id ? { ...t, isEditing: true } : t
      )
    );
  }

  // Save edited task
  saveTask(id: number, newTitle: string) {
    if (!newTitle.trim()) return;

    this.tasks.update((list) =>
      list.map((t) =>
        t.id === id ? { ...t, title: newTitle, isEditing: false } : t
      )
    );
  }

  // Cancel edit
  cancelEdit(id: number) {
    this.tasks.update((list) =>
      list.map((t) =>
        t.id === id ? { ...t, isEditing: false } : t
      )
    );
  }




}
