import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChildTask2Component } from './child-task-2/child-task-2.component';

@Component({
  selector: 'app-task-2',
  templateUrl: './task-2.component.html',
  styleUrls: ['./task-2.component.css'],
  standalone: true,   // 🔴 THIS is the only Angular 19 addition
  imports: [CommonModule, FormsModule, ChildTask2Component] // 🔴 replaces AppModule imports
})
export class Task2Component implements OnInit {

  tasks: Task[] = [];
  taskTitle: string = '';

  constructor() { }

  ngOnInit(): void { }


  // Add new task
  addTask(): void {
    if (!this.taskTitle.trim()) {
      return;
    }

    this.tasks.push({
      id: Date.now(), title: this.taskTitle, completed: false
    });

    this.taskTitle = '';
  }

  // Delete task
  deleteTask(task: Task): void {
    this.tasks = this.tasks.filter(t => t.id !== task.id);
  }



  /**********************************************************************/
  /**********************************************************************/
  /****** Below code is needed when child component is not present ******/

  // // Toggle task complete
  // toggleTask(task: Task): void {
  //   task.completed = !task.completed;
  // }

  // // Enable edit mode
  // editTask(task: Task): void {
  //   task.isEditing = true;
  // }

  // // Cancel edit
  // cancelEdit(task: Task): void {
  //   task.isEditing = false;
  // }

  // // Save edited task
  // saveTask(task: Task, input: HTMLInputElement): void {
  //   if (!input.value.trim()) return;
  //   task.title = input.value;
  //   task.isEditing = false;
  // }


  /**********************************************************************/
  /**********************************************************************/



  // Get completed count
  getCompletedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  // Track by ID (performance)
  trackById(index: number, task: Task): number {
    return task.id;
  }

}



interface Task {
  id: number;
  title: string;
  completed: boolean;
  isEditing?: boolean; // for edit mode
}