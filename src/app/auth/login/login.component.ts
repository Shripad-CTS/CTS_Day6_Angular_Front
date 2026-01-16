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
  this.authService.login(this.username, this.password).subscribe({
    next: () => {
      this.authService.checkSession();
      this.router.navigate(['/EmpList']);
    },
    error: () => alert('Invalid credentials')
  });
}

}
