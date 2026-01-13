import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  loginStatus = '';
  status=false;
  
constructor(
  private authService: AuthService,
  private router: Router
) {}

login() {
  const success = this.authService.login(this.username, this.password);

  if (success) {
    this.router.navigate(['/EmpList']); 
  } else {
    alert('Invalid credentials. Please register.');
    this.router.navigate(['/register']);  
  }
}
}
