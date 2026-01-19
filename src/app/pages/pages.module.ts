import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageComponent } from './page/page.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { AddFormComponent } from './add-form/add-form.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EmpDetailComponent } from './emp-detail/emp-detail.component';
import { RouterModule } from '@angular/router';
import { EditFormComponent } from './edit-form/edit-form.component';
import { ProfileComponent } from './profile/profile.component';


@NgModule({
  declarations: [
    PageComponent,
    EmployeeListComponent,
    AddFormComponent,
    EmpDetailComponent,
    EditFormComponent,
    ProfileComponent

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,FormsModule

  ],
  exports:[PageComponent,EmployeeListComponent]
 
})
export class PagesModule { }
