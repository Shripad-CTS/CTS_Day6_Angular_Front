import { Component, OnInit } from '@angular/core';
import { Employee } from 'src/app/models/Employee.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  employee!: Employee;

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.auth.getProfile().subscribe(res => {
      this.employee = res;
    });
  }
}
