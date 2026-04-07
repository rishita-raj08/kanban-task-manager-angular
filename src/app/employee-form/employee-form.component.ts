import { Component, OnInit } from '@angular/core';
import { User } from '../models/user.model';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit{
  user: User
  id:number
  isLoading:boolean=false
  constructor( private router : Router,private route:ActivatedRoute,private userService:UserService){}
  ngOnInit(): void {
    this.loadUsers()
  }
  loadUsers(){
    this.isLoading=true
    
    this.id = this.route.snapshot.params['id']
    console.log(this.id)
    this.userService.getUserById(this.id).subscribe((data)=>{
      this.user=data
      this.isLoading=false
    })
  }
  onSubmit():void { 
    if(this.user.id){
      this.isLoading=true   
      this.userService.updateUser(this.user.id,this.user).subscribe({
        next:()=>{
          this.isLoading=false
          this.router.navigate(['/users'])
        },
        error:()=>{
          this.isLoading=false
        }
      })   
    }   


  }

}
