import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Ensure this is imported

@Component({
  selector: 'app-root',
  standalone: true,
  // We remove 'SidebarComponent' from imports
  imports: [RouterOutlet], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent{ }
