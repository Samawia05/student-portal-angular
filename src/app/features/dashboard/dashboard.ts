// src/app/features/dashboard/dashboard.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // Pointing to the new HTML and CSS files we will create
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
// MUST match the export definition in your app.routes.ts
export class Dashboard { }