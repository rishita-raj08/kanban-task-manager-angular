import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Task } from '../models/task.model';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.css']
})
export class TaskCardComponent implements OnInit{

  currentUser:User = JSON.parse(localStorage.getItem('loggedUser'))
  role:string =""

  showModal:boolean=false

  @Input()
  task!:Task

  @Output()
  taskDeleted = new EventEmitter()
  confirmDelete(){
    this.taskDeleted.emit(this.task.id)
  }

  constructor(private router:Router){}

  ngOnInit(){
    if(!this.currentUser){
      this.router.navigate(['/login'])
    }
    this.role=this.currentUser?.role
  }
  editTask(id:number|string){
    this.router.navigate([`/task-form/${id}`])
  }
  openDeleteModal(id:number|string){
    this.showModal=true
  }
  closeModal(){
    this.showModal=false
  }

  // tasks:Task[]=[]
  // selectedTaskId:any=null
  // showModal: boolean=false;

  // constructor(private taskService:TaskService,private route:Router){}
  // ngOnInit(): void {
  //   this.loadTasks() 
  // }
  // loadTasks(){
  //   this.taskService.getTasks().subscribe({
  //     next:(data)=>{
  //       this.tasks=data
  //     },
  //     error:(err)=>{
  //       console.log(err)
  //     }
  //   })
  // }
  // openDeleteModal(id:number){
  //   this.selectedTaskId=id
  //   this.showModal=true
  // }
  // closeModal(){
  //   this.showModal=false
  //   this.selectedTaskId=null
  // }
  // confirmDelete():void{
  //   if(this.selectedTaskId){
  //     this.taskService.deleteTask(this.selectedTaskId).subscribe(()=>{
  //       this.loadTasks()
  //       this.closeModal()
  //     })
  //   }
  // }
  // deleteTask(id:number):void{
  //   this.taskService.deleteTask(id).subscribe(()=>{
  //     this.loadTasks()
  //   })
  // }
  // editTask(id:number):void{
  //   this.route.navigate(['/task-form',id])
  // }

}
