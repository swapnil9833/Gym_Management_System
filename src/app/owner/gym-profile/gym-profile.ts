import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-gym-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gym-profile.html',
  styleUrls: ['./gym-profile.css']
})
export class GymProfileComponent {

  isEditMode = false;

  gymProfile = {
    name: 'Elite Fitness Club',
    address: '123 Main Street, Mumbai, Maharashtra',
    contact: '+91 1234567899',
    email: 'info@elitefitness.com',
    openingHours: 'Monday - Saturday: 6:00 AM - 10:00 PM'
  };

  toggleEdit() {
    this.isEditMode = !this.isEditMode;
  }

  saveProfile() {
    this.isEditMode = false;
    alert('Gym profile updated successfully!');
  }
}
