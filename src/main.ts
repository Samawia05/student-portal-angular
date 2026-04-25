// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { provideRouter, RouterOutlet, RouterModule } from '@angular/router';
import { routes } from './app/app.routes'; // Import your routes definition

// Root AppComponent defined directly in main.ts
@Component({
  selector: 'app-root',
  standalone: true,
  // Crucial: Import RouterModule so routerLink and RouterOutlet work
  imports: [RouterModule, RouterOutlet], 
  // Main Layout Template
  template: `
    <div style="display: flex; flex-direction: column; min-height: 100vh; font-family: sans-serif; background-color: #f4f7f6;">
      
      <header style="background-color: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.1); padding: 0 20px; border-bottom: 3px solid #3498db;">
        <nav style="display: flex; justify-content: space-between; align-items: center; height: 60px;">
          <a routerLink="/" style="text-decoration: none; font-size: 1.5rem; font-weight: bold; color: #2c3e50;">
            Student<span style="color: #3498db;">Portal</span>
          </a>

          <div style="display: flex; gap: 20px;">
            <a routerLink="/dashboard" routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}" 
               style="text-decoration: none; color: #34495e; font-weight: 500; padding: 5px 10px; border-radius: 4px;">
              Dashboard
            </a>
            <a routerLink="/courses" routerLinkActive="active-link"
               style="text-decoration: none; color: #34495e; font-weight: 500; padding: 5px 10px; border-radius: 4px;">
              Courses
            </a>
            <a routerLink="/nav" routerLinkActive="active-link"
               style="text-decoration: none; color: #34495e; font-weight: 500; padding: 5px 10px; border-radius: 4px;">
              Nav
            </a>
            <a routerLink="/profile" routerLinkActive="active-link"
               style="text-decoration: none; color: #34495e; font-weight: 500; padding: 5px 10px; border-radius: 4px;">
              Profile
            </a>
          </div>
        </nav>
      </header>

      <main style="flex: 1; display: flex; flex-direction: column;">
        <router-outlet></router-outlet>
      </main>

      <footer style="background-color: #2c3e50; color: #ecf0f1; text-align: center; padding: 15px; font-size: 0.9rem;">
        &copy; 2026 Student Portal. All rights reserved.
      </footer>
    </div>
  `,
  // Basic inline CSS for the active link effect
  styles: [`
    .active-link {
      color: #fff !important;
      background-color: #3498db !important;
    }
  `]
})
export class AppComponent { }

// Bootstrapping
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes) // Tell Angular to use our routes definition
  ]
}).catch(err => console.error(err));