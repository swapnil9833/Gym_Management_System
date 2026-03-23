import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Booking, BookingStatus } from '../../core/models/booking.model';
import { BookingService } from '../../core/services/booking.service';

@Component({
  standalone: true,
  selector: 'app-booking-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-management.html'
})

export class BookingManagement {

  selectedStatus: BookingStatus | '' = '';
  bookings: Booking[] = [];

  constructor(private bookingService: BookingService) {
    this.bookingService.bookings$.subscribe((data: Booking[]) => {
      this.bookings = data;
    });
  }

  get filteredBookings(): Booking[] {
    if (!this.selectedStatus) return this.bookings;
    return this.bookings.filter(
      (b: Booking) => b.status === this.selectedStatus
      
    );
  }

  updateStatus(booking: Booking, newStatus: string): void {
    this.bookingService.updateStatus(
      booking.id,
      newStatus as BookingStatus
    );
  }
}