import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  errorMessage: string = ""
  isLoading: boolean = false;


  username: string = ""
  password: string = ""


  constructor(private router: Router, private userService: UserService) { }
  login(): void {
    this.isLoading = true

    this.userService.verifyLogin(this.username, this.password).subscribe({
      next: (user: User | null) => {
        console.log(user)
        if (user){
          this.router.navigate(['/kanban'])
          localStorage.setItem("loggedUser",JSON.stringify(user))
        } 
        else this.errorMessage = "Invalid username or password"
        this.isLoading = false
      },
      error: () => this.errorMessage = "Invalid username or password"
    })
  }
  goToRegister() {
    this.router.navigate(['/register'])
  }

}
