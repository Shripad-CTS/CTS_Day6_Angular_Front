import { Component } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-page',
  templateUrl: './page.component.html',
  styleUrls: ['./page.component.css']
})
export class PageComponent {

  users:User[]=[];
theColor:string='blue';


  constructor(private authservice:AuthService){}

  // show(){
  //   this.users=this.authservice.show();
  // }
  changeColor(){
    this.theColor='green';
  }
}
