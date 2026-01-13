import { Component, OnInit } from '@angular/core';
import { Employee } from 'src/app/models/Employee.model';
import { EmployeeService } from 'src/app/services/employee.service';
@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit{
  employees: Employee[] = [];
  errorMsg = '';
  constructor(private employeeService:EmployeeService){}
  ngOnInit(): void {
    this.employeeService.getEmployees().subscribe({
      next:data=>this.employees=data,
      error:err=> this.errorMsg = err.error?.message || 'Failed to load employees'
    })
  }
}
