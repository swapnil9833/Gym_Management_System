import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../core/services/booking.service';
import { Booking } from '../../core/models/booking.model';

@Component({
  selector: 'app-confirm-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './confirm-booking.html'
})
export class ConfirmBookingComponent {

  bookingData: any;
  paymentMethod: string = 'UPI';

  constructor(
    private router: Router,
    private bookingService: BookingService
  ) {
    const nav = this.router.getCurrentNavigation();
    this.bookingData = nav?.extras?.state;
  }

  confirmBooking() {

    if (!this.bookingData) return;

    const newBooking: Booking = {
      id: Date.now(),
      member: 'Swapnil Takalkar',
      classId: this.bookingData.classData.id,
      className: this.bookingData.classData.name,
      trainer: this.bookingData.classData.trainer,
      date: this.bookingData.date,
      amountPaid: this.bookingData.classData.price,
      status: 'Pending'
    };

    this.bookingService.addBooking(newBooking);

    alert('Booking Confirmed!');
    
    this.router.navigate(['/user/my-bookings']);
  }
}
