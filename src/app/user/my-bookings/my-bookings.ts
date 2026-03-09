import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../core/services/booking.service';
import { Booking } from '../../core/models/booking.model';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-bookings.html'
})
export class MyBookingsComponent implements OnInit {

  myBookings: Booking[] = [];  
  currentUser = 'Rahul Sharma';

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.bookingService.bookings$.subscribe((data: Booking[]) => {
      this.myBookings = data.filter(
        booking => booking.member === this.currentUser
      );
    });
  }

  cancelBooking(id: number): void {
    this.bookingService.updateStatus(id, 'Cancelled');
  }
}
