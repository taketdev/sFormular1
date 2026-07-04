import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { ChampStanding } from './champstanding/champstanding';
import { Calendar } from './calendar/calendar';
import { Favorites } from './favorites/favorites';
import { Live } from './live/live';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Dashboard },
  { path: 'champstanding', component: ChampStanding },
  { path: 'calendar', component: Calendar },
  { path: 'favorites', component: Favorites },
  { path: 'live', component: Live },
  { path: 'tasks', redirectTo: 'home' },
  { path: 'settings', redirectTo: 'home' }
];
