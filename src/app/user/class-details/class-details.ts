import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ClassService } from '../../core/services/class.service';
import { BookingService } from '../../core/services/booking.service';
import { FitnessClass } from '../../core/models/fitness-class.model';
import { Booking } from '../../core/models/booking.model';

@Component({
  selector: 'app-class-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './class-details.html'
})
export class ClassDetailsComponent implements OnInit {

  fitnessClass!: FitnessClass;
  currentUser = 'Rahul Sharma'; 

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private classService: ClassService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {

  const idParam = this.route.snapshot.paramMap.get('id');

  if (idParam) {

    const id = Number(idParam);

    this.classService.classes$.subscribe((classes: FitnessClass[]) => {

      const foundClass = classes.find((c: FitnessClass) => c.id === id);

      if (foundClass) {
        this.fitnessClass = foundClass;
      }

    });

  }
}

  bookClass(): void {

    const newBooking: Booking = {
      id: Date.now(),
      member: this.currentUser,
      classId: this.fitnessClass.id,
      className: this.fitnessClass.name,
      trainer: this.fitnessClass.trainer,
      date: new Date().toISOString().split('T')[0],
      amountPaid: this.fitnessClass.price ?? 0,
      status: 'Pending'
    };

    this.bookingService.addBooking(newBooking);

    alert('Class booked successfully!');

    this.router.navigate(['/user/my-bookings']);
  }
}
