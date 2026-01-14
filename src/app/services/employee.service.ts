import { Injectable } from '@angular/core';
import { Employee, EmployeePage } from '../models/Employee.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = 'http://localhost:8080/Springmvc_Mongo/api/employees';


  constructor(private http: HttpClient) { }

  // getEmployees() {
  //   return this.http.get<Employee[]>(
  //     this.apiUrl + "/EmployeeList"
  //   );
  // }
  getEmployeeDetail(id: string): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/EmployeeDetails/${id}`);
  }

  saveEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.apiUrl}/saveForm`, employee);
  }

  getEmployeesWithParam(params:any):Observable<EmployeePage>{
  return this.http.get<EmployeePage>(`${this.apiUrl}/search/`,{params});
  }
}
