import { CommonModule } from '@angular/common'; // This unlocks *ngFor and Pipes
import { FormsModule } from '@angular/forms';   // This unlocks [(ngModel)]
import { Component } from '@angular/core';

@Component({
  selector: 'app-courses', // or 'app-dashboard'
  standalone: true,
  /* Add the imports below to make the red lines in HTML disappear */
  imports: [CommonModule, FormsModule], 
  templateUrl: './courses.html',
  styleUrls: ['./courses.css']
})
export class Courses {
  searchText: string = '';
  courses = [
    { name: 'Digital Logic Design', progress: 85 },
    { name: 'Web Technologies', progress: 60 }
  ];

  enroll(course: any) {
    console.log('Enrolled in:', course.name);
  }
}