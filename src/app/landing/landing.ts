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

  goToOwner() {
    this.router.navigate(['/owner']);
  }

  goToUser() {
    this.router.navigate(['/user']);
  }
}
