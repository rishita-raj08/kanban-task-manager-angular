import { Component, OnInit, ViewChild } from '@angular/core';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, NgForm } from '@angular/forms';
import { User } from '../models/user.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {

  taskForm: FormGroup
  taskId: number
  isEditing: boolean = false

  user: User = JSON.parse(localStorage.getItem('User'))
  
  errorMessage: string = ''
  task: Task = {
    title: "",
    description: "",
    status: ""
  }
  isLoading: boolean = false
  constructor(private fb: FormBuilder, private taskService: TaskService, private route: ActivatedRoute, private router: Router) {
    this.taskForm = this.fb.group({
      title: [''],
      description: [''],
      deadline: [null],
      status: [""]
    })
  }
  ngOnInit(): void {
    this.getTask()
  }
  getTask() {
    this.route.paramMap.subscribe((params) => {
      console.log(params)
      const idParam = +params.get('id')
      if(idParam){
        this.taskId=Number(idParam)
        this.taskService.getTask(this.taskId)?.subscribe({
          next: (data) => {
            this.task = data
            this.isEditing = true
            this.taskForm.patchValue(data)
          },
          error:()=>{
            this.errorMessage="Error occured while loading task"
          }      
      })
    }})
  }
  onSubmit() {
    const taskData = {
      ...this.taskForm.value,
      // id: this.id,
      // deadline: this.taskForm.value.deadline ? new Date(this.taskForm.value.deadline) : null
      deadline: new Date('2024-12-31')
    }
    if (this.taskId) {
      this.updateTask(taskData)
    } else {
      this.addTask(taskData)

    }
  }
  addTask(taskData:any) {
    this.isLoading = true
    this.taskService.addTask(taskData).subscribe({
      next: () => {
        this.isLoading = false
        this.router.navigate(['/kanban'])
      },
      error: () => {
        this.errorMessage = "Error occured while adding task"
      }
    })

  }
  updateTask(taskData: any) {
    this.isLoading = true
    this.taskService.updateTask(taskData).subscribe({
      next: () => {

        this.isLoading = false
        this.router.navigate(['/kanban'])
      },
      error: () => {
        this.errorMessage = "Error ocuured while adding task"
      }
    })
  }
}

