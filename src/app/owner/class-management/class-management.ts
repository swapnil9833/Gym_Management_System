import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClassService } from '../../core/services/class.service';
import { FitnessClass } from '../../core/models/fitness-class.model';

@Component({
  selector: 'app-class-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './class-management.html'
})
export class ClassManagement implements OnInit { 

  classes: FitnessClass[] = [];
  isEditMode = false;

  formData: FitnessClass = {
    id: 0,
    name: '',
    trainer: '',
    duration: null as any,
    price: null as any,
    capacity: null as any,
    timeSlot: '',
    type: '',
    isBooked: false
  };

  constructor(private classService: ClassService) {}

  ngOnInit(): void {
    this.classService.classes$.subscribe(data => {
      this.classes = data;
    });
  }

  submitForm() {

    if (!this.formData.name || !this.formData.trainer) return;

    if (this.isEditMode) {

      this.classService.updateClass(this.formData);
      this.isEditMode = false;

    } else {

      const newClass: FitnessClass = {
        ...this.formData,
        id: Date.now(),
        isBooked: false ,
      };

      this.classService.addClass(newClass);
    }

    this.resetForm();
  }

  editClass(classItem: FitnessClass) {
    this.formData = { ...classItem };
    this.isEditMode = true;
  }

  deleteClass(id: number) {
    if (confirm('Are you sure you want to delete this class?')) {
      this.classService.deleteClass(id);
    }
  }

  resetForm() {
    this.formData = {
      id: 0,
      name: '',
      trainer: '',
      duration: null as any,
      price: null as any,
      capacity: null as any,
      timeSlot: '',
      type: '',
      isBooked: false   
    };

    this.isEditMode = false;
    
  } 

  
}