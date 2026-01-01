import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-2',
  templateUrl: './task-2.component.html',
  styleUrls: ['./task-2.component.css'],
  standalone: true,   // 🔴 THIS is the only Angular 19 addition
  imports: [CommonModule, FormsModule] // 🔴 replaces AppModule imports
})
export class Task2Component implements OnInit {

  tasks: Task[] = [];
  taskTitle: string = '';

  constructor() {}

  ngOnInit(): void {}

  addTask(): void {
    if (!this.taskTitle.trim()) {
      return;
    }

    this.tasks.push({
      id: Date.now(),
      title: this.taskTitle,
      completed: false
    });

    this.taskTitle = '';
  }

  toggleTask(task: Task): void {
    task.completed = !task.completed;
  }

  getCompletedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  trackById(index: number, task: Task): number {
    return task.id;
  }

}



interface Task {
  id: number;
  title: string;
  completed: boolean;
}