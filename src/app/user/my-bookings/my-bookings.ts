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

  bookings: Booking[] = [];

  upcomingBookings: Booking[] = [];
  historyBookings: Booking[] = [];

  today: string = new Date().toISOString().split('T')[0];

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {

    this.bookingService.bookings$.subscribe(data => {

      this.bookings = data;

      this.upcomingBookings = this.bookings.filter(b =>
        b.date >= this.today && b.status !== 'Cancelled'
      );

      this.historyBookings = this.bookings.filter(b =>
        b.date < this.today || b.status === 'Cancelled'
      );

    });
  }

  cancelBooking(id: number) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.cancelBooking(id);
    }
  }
}
