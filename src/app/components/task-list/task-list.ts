import { Component, OnInit } from '@angular/core';

import { TaskModel } from '../../models/task-model';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {

  tasks : TaskModel[] = [];

  constructor(private taskservice: TaskService) {}

  ngOnInit(): void {
    this.taskservice.GetTask().subscribe((response) => {
      this.tasks = response;
    });
}}
