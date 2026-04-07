import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit{
  usersData:User[]=[]
  users:User[]=[]
  isLoading:boolean=true
  filter:boolean=false
  errorMsg:string=""
  name:string=""
  position:string=""
  dept:string=""
  phn:string=""
  constructor(private userService:UserService){}
  ngOnInit(): void {
   this.getUsers()
  }
  getUsers(){
    this.isLoading=true
    this.errorMsg=""

    this.userService.getAllUsers().subscribe({
      next:(data)=>{
        this.usersData=data
        this.users=data
        this.isLoading=false
      },
      error:()=>{
        this.errorMsg="Failed to load users"
        this.isLoading=false
      }
    })
  }
  filterEmployee(){
    this.filter=true 
  }
  Input(){
    this.users=this.usersData.filter(u=>
      u.fullName?.toLowerCase().includes(this.name.toLowerCase().trim()) &&
      u.position?.toLowerCase().includes(this.position.toLowerCase().trim()) &&
      u.department?.toLowerCase().includes(this.dept.toLowerCase().trim()) &&
      u.phoneNumber?.toLowerCase().includes(this.phn.toLowerCase().trim())
  )}
  admin(){
    return this.userService.isAdmin()
  }
  deleteUser(id:number){
    this.userService.deleteUser(id).subscribe(()=>{
      this.getUsers()
    })
  }
}
