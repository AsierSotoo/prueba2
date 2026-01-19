import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';

const routes: Routes = [
  { path: '', component: Home }, 
  { path: 'tasks', component: TaskList },
  { path: 'tasks/new', component: TaskForm }, 
  { path: 'tasks/edit/:id', component: TaskForm } 

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
