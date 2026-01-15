import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from 'src/app/models/Employee.model';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-edit-form',
  templateUrl: './edit-form.component.html',
  styleUrls: ['./edit-form.component.css']
})
export class EditFormComponent implements OnInit {


  employeeEditForm!: FormGroup;

  constructor(private employeeService: EmployeeService, private fromBuilder: FormBuilder, private route: ActivatedRoute,
    private router: Router) { }

  employeeId!: string;

  isLoading = true;
  isSubmitting = false;
  ngOnInit(): void {
    this.employeeEditForm = this.fromBuilder.group({
      name: ['', Validators.required],
      jobTitle: ['', Validators.required],
      department: ['', Validators.required],
      role: ['', Validators.required],
      salary: [null, [Validators.required, Validators.min(1)]],
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      mobileNo: ['', Validators.required]
    });
    this.employeeId = this.route.snapshot.paramMap.get('id')!;
    this.loadEmployee();

  }

  loadEmployee() {
    this.employeeService.getEmployeeDetail(this.employeeId).subscribe({
      next: (employee: Employee) => {
        this.employeeEditForm.patchValue(employee);
        this.isLoading = false;
      },
      error: () => {
        alert("user not found");
        this.router.navigate(['/EmpList']);
      }
    })
  }

  getError(controlName: string): string | null {
    const control = this.employeeEditForm.get(controlName);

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
    return null;
  }

  submitForm() {
    if (this.employeeEditForm.invalid) {
      this.employeeEditForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    const updatedEmployee:Employee=this.employeeEditForm.value;
    this.employeeService.updateEmployee(this.employeeId,updatedEmployee).subscribe({
      next:()=>{
        this.isSubmitting=false;
        alert("Employee Updated successfully");
        this.router.navigate(['/EmpList']);
      },
      error:(err)=>{
        this.isSubmitting=false;
        alert("failed to update Employee")
      }
    })




  }




}
