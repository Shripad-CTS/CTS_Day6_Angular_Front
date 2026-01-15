import { Injectable } from '@angular/core';
import { Employee, EmployeePage } from '../models/Employee.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = environment.apiBaseUrl;


  constructor(private http: HttpClient) { }

  getEmployeeDetail(id: string): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/EmployeeDetails/${id}`);
  }

  saveEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.apiUrl}/saveForm`, employee);
  }

  getEmployeesWithParam(params: any): Observable<EmployeePage> {
    return this.http.get<EmployeePage>(`${this.apiUrl}/search/`, { params });
  }

  getEmployeeWithCSV(params: any) {
    return this.http.get(`${this.apiUrl}/export/csv`, {
      params,
      responseType: 'blob'
    });
  }

  deleteEmployee(id:string){
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
  updateEmployee(id:string,employee:Employee){
    return this.http.put<Employee>(`${this.apiUrl}/updateEmp/${id}`,employee);
  }
}
