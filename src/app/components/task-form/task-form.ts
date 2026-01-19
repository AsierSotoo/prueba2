import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { TaskModel } from '../../models/task-model';
import { TaskService } from '../../services/task-service';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';


@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {

    task = {
      title: "",
      description:"",
      priority:"media",
      completed: false
    }

     submitted = false;

     constructor
     (private taskservice: TaskService,
     private router: Router ) {}

    onSubmit(): void {
  this.submitted = true;

  if (!this.task.title || this.task.title.length < 3) {
    return;
  }

  this.taskservice.PostTask(this.task).subscribe(() => {
    this.router.navigate(['/tasks']);
  });
}
}
