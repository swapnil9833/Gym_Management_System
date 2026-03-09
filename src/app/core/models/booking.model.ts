export type BookingStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Rejected' | 'Cancelled';

export interface Booking {
  id: number;
  member: string;
  classId: number;        
  className: string;
  trainer: string;
  date: string;
  amountPaid: number;     
  status: BookingStatus;
}