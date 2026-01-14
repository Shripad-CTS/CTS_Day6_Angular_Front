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
  successMessage: string | null = null;
isSubmitting = false;


  constructor(private formBuilder:FormBuilder,private employeeService:EmployeeService){
  
  }
  ngOnInit(): void {
    this.employeeForm=this.formBuilder.group({
      name:['',Validators.required],
      jobTitle:['',Validators.required],
      department:['',Validators.required],
      role:['',Validators.required],
      salary:[null,[Validators.required, Validators.min(1)]],
      gender:['',Validators.required],
      email:['',[Validators.required,Validators.email]],
      address:['',Validators.required],
      mobileNo:['',[Validators.required,Validators.pattern(/^(\+91[- ]?)?[6-9]\d{9}$/)]]

    })
  }


  getError(controlName: string): string | null {
  const control = this.employeeForm.get(controlName);

  if (!control || !control.touched) return null;

  if (control.errors?.['serverError']) {
    return control.errors['serverError'];
  }

  if (control.errors?.['required']) {
    return 'This field is required';
  }

  if (control.errors?.['email']) {
    return 'Invalid email format';
  }

  if (control.errors?.['min']) {
    return 'Value must be greater than 0';
  }
  if(control.errors?.['pattern']){
    return 'Invalid no format';
  }

  return null;
}

  submitForm(): void {
  this.successMessage = null;
  this.employeeForm.markAllAsTouched();

  if (this.employeeForm.invalid) {
    return;
  }

  this.isSubmitting = true;

  const employee: Employee = this.employeeForm.value;

  this.employeeService.saveEmployee(employee).subscribe({
    next: () => {
      this.successMessage = 'Employee added successfully';
      this.isSubmitting = false;

      // Reset form
      this.employeeForm.reset();

      // Optional: reset touched/dirty state
      this.employeeForm.markAsPristine();
      this.employeeForm.markAsUntouched();
    },
    error: err => {
      this.isSubmitting = false;

      if (err.status === 400 && err.error) {
        Object.keys(err.error).forEach(field => {
          const control = this.employeeForm.get(field);
          if (control) {
            control.setErrors({ serverError: err.error[field] });
            control.markAsTouched();
          }
        });
      }
    }
  });
}

}
