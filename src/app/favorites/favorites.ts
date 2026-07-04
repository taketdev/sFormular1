import { Component, signal } from '@angular/core';

interface FavoriteDriver {
  name: string;
  team: string;
  points: number;
  lastLap: string;
  number: string;
  positionLabel: string;
  teamColorClass: string;
  timeColorClass?: string;
  progressPercent: number; // For progress bar styling
}

interface RecentTrack {
  name: string;
  date: string;
  winner: string;
  status: 'archived' | 'live';
  statusLabel: string;
}

@Component({
  selector: 'app-favorites',
  imports: [],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class Favorites {
  protected readonly favoriteDrivers = signal<FavoriteDriver[]>([
    {
      name: 'Max Verstappen',
      team: 'ORACLE RED BULL RACING',
      points: 364,
      lastLap: '1:18.442',
      number: '01',
      positionLabel: 'P1 Live',
      teamColorClass: 'redbull-theme',
      progressPercent: 92,
    },
    {
      name: 'Lando Norris',
      team: 'MCLAREN F1 TEAM',
      points: 279,
      lastLap: '1:18.502',
      number: '04',
      positionLabel: 'P2 Live',
      teamColorClass: 'mclaren-theme',
      progressPercent: 78,
    },
    {
      name: 'Charles Leclerc',
      team: 'SCUDERIA FERRARI',
      points: 245,
      lastLap: '1:19.012',
      number: '16',
      positionLabel: 'P4 Live',
      teamColorClass: 'ferrari-theme',
      timeColorClass: 'text-highlight-coral',
      progressPercent: 68,
    },
    {
      name: 'Lewis Hamilton',
      team: 'MERCEDES-AMG PETRONAS',
      points: 190,
      lastLap: '1:19.554',
      number: '44',
      positionLabel: 'P6 Live',
      teamColorClass: 'mercedes-theme',
      progressPercent: 55,
    }
  ]);

  protected readonly recentTracks = signal<RecentTrack[]>([
    {
      name: 'Circuit of the Americas',
      date: '20 OKT 2024',
      winner: 'C. LECLERC',
      status: 'archived',
      statusLabel: 'ARCHIVIERT',
    },
    {
      name: 'Autódromo Hermanos Rodríguez',
      date: '27 OKT 2024',
      winner: 'C. SAINZ',
      status: 'archived',
      statusLabel: 'ARCHIVIERT',
    },
    {
      name: 'Interlagos Circuit',
      date: '03 NOV 2024',
      winner: 'M. VERSTAPPEN',
      status: 'live',
      statusLabel: 'LIVE',
    }
  ]);
}
