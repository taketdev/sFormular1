import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly router = inject(Router);

  isStandingsPage(): boolean {
    return this.router.url.includes('/champstanding');
  }

  isCalendarPage(): boolean {
    return this.router.url.includes('/calendar');
  }

  isFavoritesPage(): boolean {
    return this.router.url.includes('/favorites');
  }

  isLivePage(): boolean {
    return this.router.url.includes('/live');
  }

  isTeamsTab(): boolean {
    return this.router.url.includes('tab=teams');
  }
}
