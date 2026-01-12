import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  loginStatus = '';
  status=false;
  constructor(private authService: AuthService) {}

  login() {
    const success = this.authService.login(this.username, this.password);
    this.status=success;
    this.loginStatus = success ? 'Login Successful' : 'Invalid Credentials';
  }
}
