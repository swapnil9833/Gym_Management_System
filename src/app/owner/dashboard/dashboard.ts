import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClassService } from '../../core/services/class.service';
import { BookingService } from '../../core/services/booking.service';
import { FitnessClass } from '../../core/models/fitness-class.model';
import { Booking } from '../../core/models/booking.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {

  classes: FitnessClass[] = [];
  bookings: Booking[] = [];

  totalRevenue = 0;
  totalBookings = 0;   
   pendingBookings = 0;

  constructor(
    private classService: ClassService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
this.classService.classes$.subscribe((data: FitnessClass[]) => {
  this.classes = data;
});

    this.bookingService.bookings$.subscribe((data: Booking[]) => {

      this.bookings = data;

      
      this.totalBookings = data.filter(
  (booking: Booking) => booking.status === 'Confirmed'
).length;

this.pendingBookings = data.filter(
  (booking: Booking) => booking.status === 'Pending'
).length;

      
      this.totalRevenue = data
        .filter((booking: Booking) => booking.status === 'Confirmed')
        .reduce(
          (total: number, booking: Booking) => total + booking.amountPaid,
          0
        );
    });
  }
}