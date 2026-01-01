import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  // Signal to store tasks
  tasks = signal<Task[]>([]);

  // Signal for input value
  taskTitle = signal('');

  // Computed signal
  completedCount = computed(() =>
    this.tasks().filter(t => t.completed).length
  );

  addTask() {
    if (!this.taskTitle().trim()) return;

    this.tasks.update(tasks => [
      ...tasks,
      {
        id: Date.now(),
        title: this.taskTitle(),
        completed: false
      }
    ]);

    this.taskTitle.set('');
  }

  toggleTask(id: number) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }
}


interface Task {
  id: number;
  title: string;
  completed: boolean;
}