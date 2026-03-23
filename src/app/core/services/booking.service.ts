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

      this.bookings = this.bookings.map(b => ({
        ...b,
        status: b.status ? b.status : 'Pending'
      }));

      this.saveToStorage();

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

  private saveToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.bookings));
  }

  getBookings(): Booking[] {
    return this.bookingsSubject.getValue();
  }

  addBooking(newBooking: Booking): void {

    const bookingWithStatus: Booking = {
      ...newBooking,
      status: newBooking.status ? newBooking.status : 'Pending'
    };

    this.bookings.push(bookingWithStatus);
    this.saveToStorage();
    this.bookingsSubject.next(this.bookings);
  }

  
  cancelBooking(bookingId: number): void {
    const booking = this.bookings.find(b => b.id === bookingId);

    if (booking) {
      booking.status = 'Cancelled';
      this.saveToStorage();
      this.bookingsSubject.next(this.bookings);
    }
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