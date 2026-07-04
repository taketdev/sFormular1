import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface RaceCard {
  date: string;
  badge: 'ABSOLVIERT' | 'DEMNÄCHST' | 'BEVORSTEHEND';
  title: string;
  flag: string;
  circuit: string;
  winner?: string;
  timeInfo?: string;
  status: 'absolviert' | 'demnaechst' | 'bevorstehend';
}

interface SessionItem {
  name: string;
  time: string;
  date: string;
  status: 'absolviert' | 'demnaechst' | 'bevorstehend';
  statusLabel: string;
  winner?: string;
}

@Component({
  selector: 'app-calendar',
  imports: [RouterLink],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {
  private readonly route = inject(ActivatedRoute);

  protected readonly activeTab = signal<string>('rennen');

  protected readonly racesList = signal<RaceCard[]>([
    {
      date: '02 MAR',
      badge: 'ABSOLVIERT',
      title: 'Bahrain GP',
      flag: '🇧🇭',
      circuit: 'Sakhir Circuit',
      winner: 'VERSTAPPEN',
      status: 'absolviert'
    },
    {
      date: '09 MAR',
      badge: 'ABSOLVIERT',
      title: 'Saudi GP',
      flag: '🇸🇦',
      circuit: 'Jeddah Corniche',
      winner: 'VERSTAPPEN',
      status: 'absolviert'
    },
    {
      date: '24 MAR',
      badge: 'DEMNÄCHST',
      title: 'Australian GP',
      flag: '🇦🇺',
      circuit: 'Albert Park',
      timeInfo: 'Start: 05:00 MEZ',
      status: 'demnaechst'
    },
    {
      date: '07 APR',
      badge: 'BEVORSTEHEND',
      title: 'Japanese GP',
      flag: '🇯🇵',
      circuit: 'Suzuka Circuit',
      status: 'bevorstehend'
    },
    {
      date: '21 APR',
      badge: 'BEVORSTEHEND',
      title: 'Chinese GP',
      flag: '🇨🇳',
      circuit: 'Shanghai International',
      status: 'bevorstehend'
    }
  ]);

  protected readonly sessionsList = signal<SessionItem[]>([
    { name: 'Freies Training 1', date: '22. MÄR', time: '02:30 MEZ', status: 'absolviert', statusLabel: 'ABSOLVIERT', winner: 'Lando Norris' },
    { name: 'Freies Training 2', date: '22. MÄR', time: '06:00 MEZ', status: 'absolviert', statusLabel: 'ABSOLVIERT', winner: 'Max Verstappen' },
    { name: 'Freies Training 3', date: '23. MÄR', time: '02:30 MEZ', status: 'absolviert', statusLabel: 'ABSOLVIERT', winner: 'Carlos Sainz' },
    { name: 'Qualifying', date: '23. MÄR', time: '06:00 MEZ', status: 'absolviert', statusLabel: 'ABSOLVIERT', winner: 'Max Verstappen' },
    { name: 'Rennen', date: '24. MÄR', time: '05:00 MEZ', status: 'demnaechst', statusLabel: 'DEMNÄCHST' }
  ]);

  constructor() {
    this.route.queryParams.subscribe(params => {
      const tab = params['tab'] || 'rennen';
      this.activeTab.set(tab);
    });
  }
}
