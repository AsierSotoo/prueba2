import { Injectable } from '@angular/core';

import { TaskModel } from '../models/task-model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private Apiurl = "https://jsonplaceholder.typicode.com/todos"

  constructor(private http: HttpClient) {}

  //Ver
  GetTask(): Observable<TaskModel[]> {
    return this.http.get<TaskModel[]>(this.Apiurl)
  }

  //Ver por ID
  GetTaskById(id:number): Observable<TaskModel>{
    return this.http.get<TaskModel>('${this.apiurl}/${id}')
  }

  //POST
  PostTask(TaskModel : TaskModel): Observable<TaskModel> {
    return this.http.post<TaskModel>(this.Apiurl, TaskModel)
  }

  //PUT
  PutTask(id:number , TaskModel : TaskModel): Observable<TaskModel>{
    return this.http.put<TaskModel>('${this.apiurl}/${id}', TaskModel)
  }

  //DELETE
  DelteTask(id:number): Observable<TaskModel>{
    return this.http.delete<TaskModel>('${this.apiurl}/${id}')
  }
}
