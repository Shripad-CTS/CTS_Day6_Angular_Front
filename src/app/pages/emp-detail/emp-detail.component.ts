import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Employee } from 'src/app/models/Employee.model';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-emp-detail',
  templateUrl: './emp-detail.component.html',
  styleUrls: ['./emp-detail.component.css']
})
export class EmpDetailComponent implements OnInit{
  employee?:Employee;
  constructor( private route: ActivatedRoute,private employeeService:EmployeeService){}
  ngOnInit(): void {
     const id = this.route.snapshot.paramMap.get('id');
     if (!id) {
  return;
}
    this.employeeService.getEmployeeDetail(id).subscribe({
      next: data => this.employee = data
    })
  }

}
