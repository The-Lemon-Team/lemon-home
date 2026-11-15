import { Routes } from '@angular/router';
import { HomeTrackerComponent } from './components/home-tracker/home-tracker.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeTrackerComponent,
    title: 'Lemon Home | Household Resources & Routines',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
