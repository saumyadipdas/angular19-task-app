import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Task2Component } from './task-2/task-2.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Task2Component],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular19-task-app';
}
