import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageComponent } from './page/page.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { AddFormComponent } from './add-form/add-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { EmpDetailComponent } from './emp-detail/emp-detail.component';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    PageComponent,
    EmployeeListComponent,
    AddFormComponent,
    EmpDetailComponent

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule

  ],
  exports:[PageComponent,EmployeeListComponent]
 
})
export class PagesModule { }
