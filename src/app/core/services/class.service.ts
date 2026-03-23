import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { FitnessClass } from '../models/fitness-class.model';

@Injectable({
  providedIn: 'root'
})
export class ClassService {

  private classesSubject = new BehaviorSubject<FitnessClass[]>([
    {
      id: 1,
      name: 'Yoga Basics',
      trainer: 'Anjali',
      duration: 60,
      capacity: 20,
      timeSlot: '6:00 AM - 7:00 AM',
      price: 500,
      type: 'Yoga',        
      isBooked: false
    },
    {
      id: 2,
      name: 'HIIT Training',
      trainer: 'Rahul',
      duration: 45,
      capacity: 15,
      timeSlot: '7:00 AM - 8:00 AM',
      price: 700,
      type: 'Cardio',      
      isBooked: false
    },
    
    {
      id: 3,
      name: 'Zumba Dance',
      trainer: 'Sneha',
      duration: 50,
      capacity: 25,
      timeSlot: '8:00 AM - 9:00 AM',
      price: 600,
      type: 'Dance',       
      isBooked: false
    }
  ]);

  classes$ = this.classesSubject.asObservable();

  constructor() {}

  private get classes(): FitnessClass[] {
    return this.classesSubject.value;
  }

  addClass(newClass: FitnessClass): void {
    const updated = [...this.classes, newClass];
    this.classesSubject.next(updated);
  }

  updateClass(updatedClass: FitnessClass): void {
    const updated = this.classes.map(cls =>
      cls.id === updatedClass.id ? updatedClass : cls
    );
    this.classesSubject.next(updated);   
  }

  deleteClass(id: number): void {
    const updated = this.classes.filter(cls => cls.id !== id);
    this.classesSubject.next(updated);
  }

  bookClass(id: number): void {
    const updated = this.classes.map(cls =>
      cls.id === id ? { ...cls, isBooked: true } : cls
    );
    this.classesSubject.next(updated);
  }
}

