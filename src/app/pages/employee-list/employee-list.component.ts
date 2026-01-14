import { Component, OnInit } from '@angular/core';
import { Employee } from 'src/app/models/Employee.model';
import { EmployeeService } from 'src/app/services/employee.service';
@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  errorMsg = '';


  search = '';
  department = '';
  role = '';

  page = 0;
  size = 10;

  sortBy = 'name';
  direction: 'asc' | 'desc' = 'asc';

  totalPages = 0;
  constructor(private employeeService: EmployeeService) { }
  ngOnInit(): void {
    this.loadEmployees();
  }
             
  loadEmployees() {
    const params: any = {
      search: this.search,
      department: this.department,
      role: this.role,
      page: this.page,
      size: this.size,
      sortBy: this.sortBy,
      direction: this.direction
    };

    this.employeeService.getEmployeesWithParam(params).subscribe({
      next: res => {
        this.employees = res.content;
        this.totalPages = res.totalPages;
      },
      error: err => {
        this.errorMsg = err.error?.message || 'their is some issues';
      }
    })
  }


  onSearchChange() {
    this.page = 0,
      this.loadEmployees()
  }

  sort(fields:string){
    if(this.sortBy===fields){
       this.direction = this.direction === 'asc' ? 'desc' : 'asc';
    }else{
      this.sortBy=fields;
      this.direction='asc';
    }
    this.loadEmployees();
  }

  prevPage(){
    if(this.page>0){
      this.page--;
      this.loadEmployees();
    }

  }

  nextPage(){
    if(this.page<this.totalPages-1){
      this.page++;
      this.loadEmployees();
    }
  }

}
