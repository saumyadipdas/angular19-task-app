import { Component, signal, computed, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChildTaskComponent } from './child-task/child-task.component';




@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule, ChildTaskComponent],
  templateUrl: './task.component.html',
})
export class TaskComponent {

  // Tasks stored as a signal
  //tasks = signal<Task[]>([]); // Array of tasks [OLD, before child-component changes]
  tasks = signal<Signal<Task>[]>([]); // Array of tasks, each task is itself a signal

  // Signal for the new task input field
  taskTitle = signal('');



  // Computed signal for completed tasks count
  // completedCount = computed(() =>
  //   // Computed signal to track completed tasks count
  //   this.tasks().filter(t => t.completed).length
  // );
  completedCount = computed(() =>
    this.tasks().filter((t) => t().completed).length
  );




  /*********************************************************************************************************************/
  // --- CRUD Operations ------------------------------------------------------

  // Add new task
  addTask() {
    const title = this.taskTitle().trim();
    if (!title) return;

    // Add new task as a signal
    this.tasks.update((list) => [
      ...list,
      signal<Task>({ id: Date.now(), title, completed: false }),
    ]);

    // Reset input
    this.taskTitle.set('');
  }

  // Delete task by id
  deleteTask(taskId: number) {
    this.tasks.update((list) => list.filter((t) => t().id !== taskId));
  }

  // trackBy function for *ngFor
  trackById(index: number, task: Signal<Task>) {
    return task().id;
  }




  /**********************************************************************/
  /**********************************************************************/
  /****** Below code is needed when child component is not present ******/

  // // Create new task
  // addTask() {
  //   if (!this.taskTitle().trim()) return;

  //   // Add a new task as a signal
  //   this.tasks.update((list) => [
  //     ...list,
  //     { id: Date.now(), title: this.taskTitle(), completed: false },
  //   ]);

  //   // Reset input field
  //   this.taskTitle.set('');
  // }


  // // Delete task
  // deleteTask(id: number) {
  //   this.tasks.update((list) => list.filter((t) => t.id !== id));
  // }

  // // Toggle completed
  // toggleTask(id: number) {
  //   this.tasks.update((list) =>
  //     list.map((t) =>
  //       t.id === id ? { ...t, completed: !t.completed } : t
  //     )
  //   );
  // }


  // // Enable edit mode
  // editTask(id: number) {
  //   this.tasks.update((list) =>
  //     list.map((t) =>
  //       t.id === id ? { ...t, isEditing: true } : t
  //     )
  //   );
  // }

  // // Save edited task
  // saveTask(id: number, newTitle: string) {
  //   if (!newTitle.trim()) return;

  //   this.tasks.update((list) =>
  //     list.map((t) =>
  //       t.id === id ? { ...t, title: newTitle, isEditing: false } : t
  //     )
  //   );
  // }

  // // Cancel edit
  // cancelEdit(id: number) {
  //   this.tasks.update((list) =>
  //     list.map((t) =>
  //       t.id === id ? { ...t, isEditing: false } : t
  //     )
  //   );
  // }

  /**********************************************************************/
  /**********************************************************************/



}




// Define Task interface
interface Task {
  id: number;
  title: string;
  completed: boolean;
  isEditing?: boolean; // For optional edit mode
}