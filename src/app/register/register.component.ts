import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  errorMessage: string = "";
  isLoading: boolean = false;

  constructor(private userService: UserService, private router: Router) { }

  register(form: NgForm) {
    if (form.invalid) return

    this.isLoading = true
    this.errorMessage = ""

    this.userService.registerUser(form.value).subscribe({
      next: () => {
        console.log(form.value)
        this.isLoading = false
        form.resetForm()
        this.router.navigate(['/login'])
      },
      error: (error) => {
        this.isLoading = false
        this.errorMessage = "Registration failed. Please try again later."
        console.log(error)
      }
    })
  }
}
