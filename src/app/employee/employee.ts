import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class EmployeeComponent {

  employees = [
    {
      id: 101,
      name: 'John Doe',
      department: 'HR'
    },
    {
      id: 102,
      name: 'Alice Smith',
      department: 'IT'
    },
    {
      id: 103,
      name: 'David Miller',
      department: 'Finance'
    }
  ];

}