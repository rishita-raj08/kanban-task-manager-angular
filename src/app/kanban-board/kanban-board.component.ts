import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.model';
import { Router } from '@angular/router';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-kanban-board',
  templateUrl: './kanban-board.component.html',
  styleUrls: ['./kanban-board.component.css']
})
export class KanbanBoardComponent implements OnInit {
  stages: string[] = ["To Do", "In Progress", "Done"]
  tasks: Task[] = []
  role: string = ''

  constructor(private taskService: TaskService, private router: Router,private userService:UserService) { }

  id: number

  ngOnInit(): void {
    this.loadTasks()
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}')
    this.role = user.role
    this.id = user.id
    console.log(user)

  }
  loadTasks() {
    this.taskService.getTasks().subscribe((data) => {
      this.tasks = data
    })
  }
  getTasksForStage(stage: string) {
    return this.tasks.filter(task => task.status === stage)
  }
  drop(event: CdkDragDrop<Task[]>, newStatus: string) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex)
    } else {
      const task = event.item.data
      task.status = newStatus
      this.taskService.updateTask(task).subscribe(() => {
        this.loadTasks()
      })
    }
  }
  onAddTask() {
    this.router.navigate(['/task-form'])
  }
  goToEmpDetails() {
    this.router.navigate(['/users'])
  }
  goToUserProfile() {
    this.router.navigate([`/profile-detail/${this.id}`])
  }
  onTaskDeleted(taskId: number) {
    this.taskService.deleteTask(taskId).subscribe(() => {
      this.loadTasks()
    })
  }
  admin(){
    return this.userService.isAdmin()
  }
}
