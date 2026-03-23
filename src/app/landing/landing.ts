import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.html',
  styleUrls: ['./landing.css']
})
export class LandingComponent {

  constructor(private router: Router) {}

  
  roles = [
    {
      title: 'Owner Panel',
      description: 'Manage gym profile, classes, and bookings',
      buttonText: 'Continue as Owner',
      buttonClass: 'btn-primary',
      route: '/owner'
    },
    {
      title: 'User Panel',
      description: 'Browse classes and book your sessions',
      buttonText: 'Continue as User',
      buttonClass: 'btn-success',
      route: '/user'
    }
  ];

 
  navigate(route: string) {
    this.router.navigate([route]);
  }
}
