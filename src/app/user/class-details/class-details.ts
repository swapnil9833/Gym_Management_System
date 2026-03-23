import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClassService } from '../../core/services/class.service';
import { FitnessClass } from '../../core/models/fitness-class.model';


@Component({
  selector: 'app-class-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './class-details.html'
})
export class ClassDetailsComponent implements OnInit {

  fitnessClass!: FitnessClass;
  currentUser = 'Rahul Sharma';

  trainerDetails: any = {};

  
  selectedDate: string = '';
  selectedTime: string = '';
  today: string = new Date().toISOString().split('T')[0];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private classService: ClassService
  ) {}

  ngOnInit(): void {

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      const id = Number(idParam);

      this.classService.classes$.subscribe((classes: FitnessClass[]) => {

        const foundClass = classes.find(c => c.id === id);

        if (foundClass) {
          this.fitnessClass = foundClass;

          this.setTrainerDetails(foundClass.trainer);
        }
      });
    }
  }

  setTrainerDetails(trainerName: string) {

    const trainers: any = {
      'rahul sharma': {
        image: 'https://randomuser.me/api/portraits/men/1.jpg',
        experience: '5 Years',
        rating: 4.5,
        reviews: 120,
        slots: ['Morning 6 AM', 'Evening 6 PM']
      },
      'amit singh': {
        image: 'https://randomuser.me/api/portraits/men/2.jpg',
        experience: '3 Years',
        rating: 4.2,
        reviews: 80,
        slots: ['Morning 7 AM']
      }
    };

    const key = trainerName.toLowerCase().trim();

    this.trainerDetails = trainers[key] || {
      image: 'https://randomuser.me/api/portraits/lego/1.jpg',
      experience: '2 Years',
      rating: 4,
      reviews: 50,
      slots: [this.fitnessClass?.timeSlot || 'Flexible']
    };
  }

  getStars(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }

  proceedToConfirm(): void {

    if (!this.selectedDate || !this.selectedTime) {
      alert('Please select date and time');
      return;
    }

    this.router.navigate(['/user/confirm-booking'], {
      state: {
        classData: this.fitnessClass,
        date: this.selectedDate,
        time: this.selectedTime
      }
    });
  }
}