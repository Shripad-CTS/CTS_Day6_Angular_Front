import { Component } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  
  user: User ={
    username:'',
    password:'',
    role:''
  };

     constructor(
  private authService: AuthService,
  private router: Router
) {}

register() {
    this.authService.register(this.user).subscribe({
      next: () => {
        alert('Registration successful. Please login.');
        this.router.navigate(['/login']);
      },
      error: (err:any) => {
        if (err.status === 409) {
          alert('User already exists');
        } else {
          alert('Registration failed');
        }
      }
    });
}


}
