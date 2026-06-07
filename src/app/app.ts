import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

import { HeaderComponent } from './header/header';
import { StudentComponent } from './student/student';
import { RegistrationComponent } from './registration/registration';
import { EmployeeComponent } from './employee/employee';
import { UserListComponent } from './user-list/user-list';
import { StudentCrudComponent } from './student-crud/student-crud';
import { EmployeeDashboardComponent } from './employee-dashboard/employee-dashboard';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,

    HeaderComponent,
    StudentComponent,
    RegistrationComponent,
    EmployeeComponent,
    UserListComponent,
    StudentCrudComponent,
    EmployeeDashboardComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}