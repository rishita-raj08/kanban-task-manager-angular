import { Component, OnInit } from '@angular/core';
import { User } from '../models/user.model';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.css']
})
export class EmployeeDetailComponent implements OnInit {
  user:User
  id:number

  constructor(private route:ActivatedRoute,private userService:UserService,private router:Router){}

  ngOnInit(): void {
    this.id= this.route.snapshot.params['id']
    this.userService.getUserById(this.id).subscribe(data=>{
      this.user=data
    })
  }
  backToList(){
    this.router.navigate(['/users'])
    
  }
}
