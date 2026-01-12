import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { User } from './models/user.model';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
activeView: 'login' | 'register' | '' = '';


  showRegister() {
    this.activeView='register'
}



showLogin() {
this.activeView='login'
}

users:User[]=[];
 constructor(private authService: AuthService) {}




  
}
