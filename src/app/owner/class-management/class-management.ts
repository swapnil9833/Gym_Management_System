import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { ClassService } from '../../core/services/class.service';
import { FitnessClass } from '../../core/models/fitness-class.model';

@Component({
  selector: 'app-class-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './class-management.html'
})
export class ClassManagement implements OnInit {

  classes: FitnessClass[] = [];
  isEditMode = false;

  classForm!: FormGroup; 

  constructor(
    private fb: FormBuilder,
    private classService: ClassService
  ) {}

  ngOnInit(): void {

    
    this.classForm = this.fb.group({
      id: [0],
      name: ['', [Validators.required, Validators.pattern('^[A-Za-z ]+$')]],
      trainer: ['', [Validators.required, Validators.pattern('^[A-Za-z ]+$')]],
      duration: [null, [Validators.required, Validators.min(10)]],
      price: [null, [Validators.required, Validators.min(100)]],
      capacity: [null, [Validators.required, Validators.min(1)]],
      type: ['', Validators.required],
      timeSlot: ['', Validators.required],
      isBooked: [false]
    });

    this.classService.classes$.subscribe(data => {
      this.classes = data;
    });
  }

  submitForm() {

    if (this.classForm.invalid) {
      this.classForm.markAllAsTouched();
      return;
    }

    const formValue = this.classForm.value;

     
    const formattedData: FitnessClass = {
      id: formValue.id ?? Date.now(),
      name: formValue.name ?? '',
      trainer: formValue.trainer ?? '',
      duration: Number(formValue.duration),
      price: Number(formValue.price),
      capacity: Number(formValue.capacity),
      type: formValue.type ?? '',
      timeSlot: formValue.timeSlot ?? '',
      isBooked: false
    };

    if (this.isEditMode) {
      this.classService.updateClass(formattedData);
      this.isEditMode = false;
    } else {
      this.classService.addClass(formattedData);
    }

    this.resetForm();
  }

  editClass(classItem: FitnessClass) {
    this.classForm.patchValue(classItem);
    this.isEditMode = true;
  }

  deleteClass(id: number) {
    if (confirm('Are you sure you want to delete this class?')) {
      this.classService.deleteClass(id);
    }
  }

  resetForm() {
    this.classForm.reset({
      id: 0,
      name: '',
      trainer: '',
      duration: null,
      price: null,
      capacity: null,
      type: '',
      timeSlot: '',
      isBooked: false
    });

    this.isEditMode = false;
  }
}