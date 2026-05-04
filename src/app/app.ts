import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { SeitenListComponent } from './components/seiten-list/seiten-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, SeitenListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = signal('CONFLUENCE');
  loading = signal(true);
  isDark = signal(false);

  constructor() {
    // Simulate initial load for spring animation effect
    setTimeout(() => this.loading.set(false), 1200);
    this.initTheme();
  }

  initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      this.setTheme(true);
    }
  }

  toggleTheme() {
    this.setTheme(!this.isDark());
  }

  setTheme(dark: boolean) {
    this.isDark.set(dark);
    if (dark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }
}
