
export interface FitnessClass {
  id: number;
  name: string;
  trainer: string;
  duration: number;
  capacity: number;
  price: number;
  timeSlot: string;
  type: string;        
  isBooked: boolean;
}