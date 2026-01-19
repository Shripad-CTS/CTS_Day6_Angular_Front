import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeListComponent } from './pages/employee-list/employee-list.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { EmpDetailComponent } from './pages/emp-detail/emp-detail.component';
import { AddFormComponent } from './pages/add-form/add-form.component';
import { EditFormComponent } from './pages/edit-form/edit-form.component';
import { ProfileComponent } from './pages/profile/profile.component';

const routes: Routes = [{path:"EmpList",component:EmployeeListComponent},
  {path:"login",component:LoginComponent},
  {path:"register",component:RegisterComponent},
  {path:"ViewEmp/:id",component:EmpDetailComponent},
  {path:"employeeForm",component:AddFormComponent},
  { path: 'edit/:id', component: EditFormComponent },
  { path: 'profile', component: ProfileComponent }


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
