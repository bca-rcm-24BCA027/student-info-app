import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboardComponent {

  searchText = '';

  employees = [
    {
      name: 'John Doe',
      department: 'HR',
      salary: 35000
    },
    {
      name: 'Alice Smith',
      department: 'IT',
      salary: 50000
    },
    {
      name: 'David Miller',
      department: 'Finance',
      salary: 45000
    },
    {
      name: 'Robert Brown',
      department: 'Marketing',
      salary: 40000
    }
  ];

  get filteredEmployees() {
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}