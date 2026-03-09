
import { Injectable } from '@angular/core';
import { Gym } from '../models/gym.model';

@Injectable({
  providedIn: 'root'
})
export class GymService {

  private gymData!: Gym;

  getGym() {
    return this.gymData;
  }

  saveGym(data: Gym) {
    this.gymData = data;
  }
}