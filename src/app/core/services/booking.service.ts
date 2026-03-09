import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Booking, BookingStatus } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private storageKey = 'gym_bookings';

  private bookings: Booking[] = [];

  private bookingsSubject = new BehaviorSubject<Booking[]>([]);
  bookings$ = this.bookingsSubject.asObservable();

  constructor() {
    this.loadBookings();
  }

  private loadBookings(): void {

    const savedData = localStorage.getItem(this.storageKey);

    if (savedData) {
      this.bookings = JSON.parse(savedData);
    } else {

      this.bookings = [
        {
          id: 1,
          member: 'Rahul Sharma',
          classId: 101,
          className: 'Morning Yoga',
          trainer: 'Anita',
          date: '2026-02-28',
          amountPaid: 500,
          status: 'Confirmed'
        },
        {
          id: 2,
          member: 'Priya Singh',
          classId: 102,
          className: 'Cardio Blast',
          trainer: 'Rahul',
          date: '2026-02-28',
          amountPaid: 700,
          status: 'Pending'
        }
      ];

      this.saveToStorage();
    }

    this.bookingsSubject.next(this.bookings);
  }

  // Save bookings
  private saveToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.bookings));
  }

  getBookings(): Booking[] {
    return this.bookingsSubject.getValue();
  }

  addBooking(newBooking: Booking): void {
    this.bookings.push(newBooking);
    this.saveToStorage();
    this.bookingsSubject.next(this.bookings);
  }

  updateStatus(bookingId: number, newStatus: BookingStatus): void {

    const booking = this.bookings.find(b => b.id === bookingId);

    if (booking) {
      booking.status = newStatus;
      this.saveToStorage();
      this.bookingsSubject.next(this.bookings);
    }
  }

  getTotalRevenue(): number {
    return this.bookings
      .filter(b => b.status === 'Confirmed')
      .reduce((total, booking) => total + booking.amountPaid, 0);
  }

}