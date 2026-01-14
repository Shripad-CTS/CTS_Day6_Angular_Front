import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Employee } from 'src/app/models/Employee.model';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-add-form',
  templateUrl: './add-form.component.html',
  styleUrls: ['./add-form.component.css']
})
export class AddFormComponent implements OnInit{
  employeeForm!:FormGroup;

  constructor(private formBuilder:FormBuilder,private employeeService:EmployeeService){
  
  }
  ngOnInit(): void {
    this.employeeForm=this.formBuilder.group({
      name:['',Validators.required],

    })
  }

  submit(): void{
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const employee:Employee=this.employeeForm.value;

    this.employeeService.saveEmployee(employee).subscribe({

    });
  }
}
