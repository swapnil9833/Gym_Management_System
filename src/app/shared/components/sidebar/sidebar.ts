import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html'
})
export class SidebarComponent {

  role: 'owner' | 'user' = 'user';

  constructor(private router: Router) {
    const url = this.router.url;

    if (url.includes('/owner')) {
      this.role = 'owner';
    } else if (url.includes('/user')) {
      this.role = 'user';
    }
  }

  menu = {
    owner: [
      { label: 'Dashboard', route: '/owner/dashboard' },
      { label: 'Class Management', route: '/owner/classes' },
      { label: 'Bookings', route: '/owner/bookings' },
      { label: 'Profile', route: '/owner/profile' }
    ],

    user: [
      { label: 'Browse Classes', route: '/user/browse' },
      { label: 'My Bookings', route: '/user/my-bookings' }
    ]
  };

}