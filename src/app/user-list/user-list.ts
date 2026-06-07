import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent {

  users = [
    {
      name: 'John Doe',
      email: 'john@gmail.com',
      website: 'john.com'
    },
    {
      name: 'Alice Smith',
      email: 'alice@gmail.com',
      website: 'alice.com'
    },
    {
      name: 'David Miller',
      email: 'david@gmail.com',
      website: 'david.com'
    },
    {
      name: 'Robert Brown',
      email: 'robert@gmail.com',
      website: 'robert.com'
    }
  ];

}