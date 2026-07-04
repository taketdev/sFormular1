import { Component, signal } from '@angular/core';

interface LiveLeaderboardDriver {
  pos: string;
  nr: string;
  firstName: string;
  lastName: string;
  team: string;
  gap: string;
  interval: string;
  teamColorClass: string;
  hasRadio?: boolean;
}

@Component({
  selector: 'app-live',
  imports: [],
  templateUrl: './live.html',
  styleUrl: './live.scss',
})
export class Live {
  protected readonly leaderboardDrivers = signal<LiveLeaderboardDriver[]>([
    {
      pos: '01',
      nr: '1',
      firstName: 'Max',
      lastName: 'VERSTAPPEN',
      team: 'Red Bull Racing',
      gap: 'INTERVALL',
      interval: '-',
      teamColorClass: 'redbull-stripe'
    },
    {
      pos: '02',
      nr: '44',
      firstName: 'Lewis',
      lastName: 'HAMILTON',
      team: 'Mercedes-AMG',
      gap: '+12.402',
      interval: '+12.402',
      teamColorClass: 'mercedes-stripe'
    },
    {
      pos: '03',
      nr: '16',
      firstName: 'Charles',
      lastName: 'LECLERC',
      team: 'Scuderia Ferrari',
      gap: '+13.243',
      interval: '+0.841',
      teamColorClass: 'ferrari-stripe',
      hasRadio: true
    },
    {
      pos: '04',
      nr: '4',
      firstName: 'Lando',
      lastName: 'NORRIS',
      team: 'McLaren F1 Team',
      gap: '+15.912',
      interval: '+2.669',
      teamColorClass: 'mclaren-stripe'
    },
    {
      pos: '05',
      nr: '11',
      firstName: 'Sergio',
      lastName: 'PEREZ',
      team: 'Red Bull Racing',
      gap: '+20.445',
      interval: '+4.533',
      teamColorClass: 'redbull-stripe'
    },
    {
      pos: '06',
      nr: '63',
      firstName: 'George',
      lastName: 'RUSSELL',
      team: 'Mercedes-AMG',
      gap: '+22.102',
      interval: '+1.657',
      teamColorClass: 'mercedes-stripe'
    }
  ]);
}
