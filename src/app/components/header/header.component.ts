import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html'
})
export class HeaderComponent {

  isLoggedIn$ = this.authService.isLoggedIn();
  role$ = this.authService.getRole();
  message$ = this.authService.getMessage();

  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }

  isAdmin(role: string | null): boolean {
    return role === 'ROLE_ADMIN';
  }

  isManager(role: string) {
  return role === 'ROLE_MANAGER';
}

isEmployee(role: string) {
  return role === 'ROLE_EMPLOYEE';
}
}
