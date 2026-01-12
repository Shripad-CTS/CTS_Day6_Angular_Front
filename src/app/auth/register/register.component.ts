import { Component } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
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

     constructor(private authService: AuthService) {}
     
     register(){
        this.authService.register({ ...this.user });
        alert('registration successful');
        this.user = {
    username: '',
    password: '',
    role: ''
  };
     }
     

}
