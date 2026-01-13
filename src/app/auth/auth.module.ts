import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { FormsModule } from '@angular/forms';
import { PagesModule } from '../pages/pages.module';
import { MatButtonModule } from "@angular/material/button";



@NgModule({
  declarations: [
    LoginComponent,
    RegisterComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    PagesModule,
    MatButtonModule
],
  exports:[
    LoginComponent,
    RegisterComponent
  ]
})
export class AuthModule { }
