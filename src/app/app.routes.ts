import { Routes } from '@angular/router';

export const routes: Routes = [

   {
    path: '',
    loadComponent: () =>
     import('./landing/landing')
        .then(m => m.LandingComponent)
  },

  
  {
    path: 'owner',
    loadChildren: () =>
      import('./owner/owner.routes').then(m => m.OWNER_ROUTES)
  },

  
  {
    path: 'user',
    loadComponent: () =>
      import('./user/layout/user-layout/user-layout')
        .then(m => m.UserLayoutComponent),
    children: [
      {
        path: 'browse',
        loadComponent: () =>
          import('./user/browse-classes/browse-classes')
            .then(m => m.BrowseClassesComponent)
      },
      {
        path: 'class-details/:id',
        loadComponent: () =>
          import('./user/class-details/class-details')
            .then(m => m.ClassDetailsComponent)
      },
      {
        path: 'my-bookings',
        loadComponent: () =>
          import('./user/my-bookings/my-bookings')
            .then(m => m.MyBookingsComponent)
      },
      {
        path: '',
        redirectTo: 'browse',
        pathMatch: 'full'
      },
      {
  path: 'confirm-booking',
  loadComponent: () =>
    import('./user/confirm-booking/confirm-booking')
      .then(m => m.ConfirmBookingComponent)
}
    ]
  },

  {
    path: '**',
    redirectTo: ''
  }

];