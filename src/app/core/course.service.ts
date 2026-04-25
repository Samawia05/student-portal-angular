import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private courses = [
    { id: 1, name: 'Angular Basics', progress: 30 },
    { id: 2, name: 'TypeScript Mastery', progress: 70 },
    { id: 3, name: 'Web Development', progress: 50 }
  ];

  private coursesSubject = new BehaviorSubject<any[]>([]);
  courses$ = this.coursesSubject.asObservable(); // [cite: 67]

  loadCourses() {
    this.coursesSubject.next(this.courses); // [cite: 78]
  }

  enroll(courseId: number) {
    alert('Enrolled in course ID: ' + courseId); // [cite: 80]
  }
}