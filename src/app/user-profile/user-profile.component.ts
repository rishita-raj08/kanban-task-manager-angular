import { Component } from '@angular/core';
import { User } from '../models/user.model';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent {
  user:User
  id:number
  isLoading:boolean=false

  constructor(private route:ActivatedRoute,private userService:UserService,private router:Router){}

  ngOnInit(): void {
    this.loadUserProfile()
  }
  loadUserProfile(){
    this.id= this.route.snapshot.params['id']
    this.userService.getUserById(this.id).subscribe(data=>{
      this.user=data
    })
  }
  kanban():void{
    this.router.navigate(['/kanban'])
  }
  logout():void{
    this.router.navigate(['/login'])
  }
}
