import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-crud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-crud.html',
  styleUrl: './student-crud.css'
})
export class StudentCrudComponent {

  students: any[] = [];

  student = {
    name: '',
    email: '',
    course: ''
  };

  editIndex: number = -1;

  saveStudent() {

    if (this.editIndex === -1) {

      this.students.push({
        ...this.student
      });

    } else {

      this.students[this.editIndex] = {
        ...this.student
      };

      this.editIndex = -1;
    }

    this.student = {
      name: '',
      email: '',
      course: ''
    };
  }

  editStudent(index: number) {

    this.student = {
      ...this.students[index]
    };

    this.editIndex = index;
  }

  deleteStudent(index: number) {

    this.students.splice(index, 1);
  }

}