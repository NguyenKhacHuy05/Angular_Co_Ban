import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

interface TodoLists{
  id: number;
  jobName: string;
  status: boolean;
}
@Component({
  selector: 'app-todo',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  job: string = "";
  todoJob = signal<TodoLists[]>([
    {id: 1, jobName: "Đọc sách", status: true},
    {id: 2, jobName: "Ghi chép", status: false},
    {id: 3, jobName: "Nấu ăn", status: true},
    {id: 4, jobName: "Chạy bộ", status: false}
  ]);
  addJob(): void{
    const newID = this.todoJob().length > 0 ? Math.max(...this.todoJob().map(task => task.id)) + 1 : 1;
    const newJob: TodoLists = {
      id: newID,
      jobName: this.job,
      status: false
    };
    this.todoJob.update(currentList => [...currentList, newJob])
  }
  editJob(id: number): void{
    this.todoJob.update(currencyList => currencyList.map(p => p.id === id ? {...p, jobName: this.job} : p));
  }
  delJob(id: number): void{
    this.todoJob.update(currencyList => currencyList.filter(p => p.id != id));
  }
  changeStatus(id: number): void{
    this.todoJob.update(currentList => currentList.map(p => p.id === id ? {...p, status: (p.status == true ? false : true)} :p))
  }
}
