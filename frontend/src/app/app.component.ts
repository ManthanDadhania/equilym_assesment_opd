import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  pageTitle = 'Dashboard';
  todayLabel = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());

  constructor(public auth: AuthService, private router: Router) {
    this.updatePageTitle(this.router.url);
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(event => {
      this.updatePageTitle((event as NavigationEnd).urlAfterRedirects);
    });
  }

  private updatePageTitle(url: string): void {
    if (url.startsWith('/patients')) this.pageTitle = 'Patients';
    else if (url.startsWith('/appointments')) this.pageTitle = 'Appointments';
    else if (url.startsWith('/consultations')) this.pageTitle = 'Consultations';
    else this.pageTitle = 'Dashboard';
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
