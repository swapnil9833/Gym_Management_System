
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-gym-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gym-profile.html',
  styleUrls: ['./gym-profile.css']
})
export class GymProfileComponent implements OnInit {

  isEditMode = false;

  gymForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

    
    this.gymForm = this.fb.group({
      name: ['Elite Fitness Club', [
        Validators.required,
        Validators.pattern('^[A-Za-z ]+$')
      ]],
      address: ['123 Main Street, Mumbai, Maharashtra', Validators.required],
      contact: ['+91 1234567899', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],
      email: ['info@elitefitness.com', [
        Validators.required,
        Validators.email
      ]],
      openingHours: ['Monday - Saturday: 6:00 AM - 10:00 PM', Validators.required]
    });
  }

  toggleEdit() {
    this.isEditMode = !this.isEditMode;
  }

  saveProfile() {

    if (this.gymForm.invalid) {
      this.gymForm.markAllAsTouched();
      return;
    }

    console.log(this.gymForm.value); 

    this.isEditMode = false;

    alert('Gym profile updated successfully!');
  }
}