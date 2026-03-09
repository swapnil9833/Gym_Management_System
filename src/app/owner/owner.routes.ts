import { Routes } from '@angular/router';

import { OwnerLayoutComponent } from './owner-layout/owner-layout';
import { DashboardComponent } from './dashboard/dashboard';
import { ClassManagement } from './class-management/class-management';
import { BookingManagement } from './booking-management/booking-management';
import { GymProfileComponent } from './gym-profile/gym-profile';

export const OWNER_ROUTES: Routes = [
  {
    path: '',
    component: OwnerLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'classes', component: ClassManagement },
      { path: 'bookings', component: BookingManagement },
      { path: 'profile', component: GymProfileComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];