import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  public apiUrl = "https://kanban-backendd.onrender.com/tasks"

  constructor(private http:HttpClient) { }

  getTask(id:number){
    return this.http.get<Task>(`${this.apiUrl}/${id}`)
  }
  getTasks(){
    return this.http.get<Task[]>(`${this.apiUrl}`)
  }
  addTask(newTask:Task){
    return this.http.post<Task>(`${this.apiUrl}`,newTask)
  }
  updateTaskStatus(id:number,status:string){
    return this.http.patch<Task>(`${this.apiUrl}/${id}`,{status})
  }
  updateTask(updatedTask:Task){
    return this.http.put<Task>(`${this.apiUrl}/${updatedTask.id}`,updatedTask)
  }
  deleteTask(id:number){
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }
  
}
