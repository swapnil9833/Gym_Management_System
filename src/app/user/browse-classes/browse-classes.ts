import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClassService } from '../../core/services/class.service';
import { BookingService } from '../../core/services/booking.service';
import { FitnessClass } from '../../core/models/fitness-class.model';
import { Booking } from '../../core/models/booking.model';

@Component({
  selector: 'app-browse-classes',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './browse-classes.html',
  styleUrls: ['./browse-classes.css']
})
export class BrowseClassesComponent implements OnInit {

  classes: FitnessClass[] = [];
  currentUser = 'Rahul Sharma'; 

  constructor(
    private classService: ClassService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.classService.classes$.subscribe((data: FitnessClass[]) => {
      this.classes = data;
    });
  }

  bookClass(cls: FitnessClass): void {

    
    this.classService.bookClass(cls.id);

    
    const newBooking: Booking = {
      id: Date.now(),
      member: this.currentUser,
      classId: cls.id,
      className: cls.name,
      trainer: cls.trainer,
      date: new Date().toISOString().split('T')[0],
      amountPaid: cls.price,
      status: 'Pending'
    };

    this.bookingService.addBooking(newBooking);

    alert('Class booked successfully!');
  }
}



