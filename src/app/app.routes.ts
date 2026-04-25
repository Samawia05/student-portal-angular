// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  // 1. DEFAULT REDIRECT: Confirms the empty path redirects to dashboard
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, 
  
  // 2. MAIN ROUTES (Lazy-loaded Standalone Components)
  { 
    path: 'dashboard', 
    // --- CHANGE THIS: use 'loadComponent' instead of 'loadChildren' ---
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard) 
  },
  { 
    path: 'courses', 
    // --- CHANGE THIS TOO: use 'loadComponent' here as well ---
    loadComponent: () => import('./features/courses/courses').then(m => m.Courses) 
  },
  { 
    path: 'profile', 
    // --- AND CHANGE THIS ONE: use 'loadComponent' here too ---
    loadComponent: () => import('./features/profile/profile.component').then(m => m.Profile) 
  },
  
  // 3. WILDCARD (OPTIONAL): Keeps navigation safe if an unknown URL is typed
  { path: '**', redirectTo: 'dashboard' } 
];