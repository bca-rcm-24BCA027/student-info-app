import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class StudentComponent {

  name = 'John Doe';
  email = 'john@gmail.com';
  course = 'Angular';
  mobile = '9876543210';

}