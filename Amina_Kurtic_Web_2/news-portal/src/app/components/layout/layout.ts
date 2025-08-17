import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class Layout {
  constructor(public router: Router) {}

  logout() {
    localStorage.removeItem('korisnik');
    this.router.navigate(['/login']);
  }

  jePrijavljen(): boolean {
    return !!localStorage.getItem('korisnik');
  }

  jeAdmin(): boolean {
    const korisnik = localStorage.getItem('korisnik');
    if (!korisnik) return false;

    try {
      return JSON.parse(korisnik).role === 'admin';
    } catch {
      return false;
    }
  }

  getInitials(): string {
  const korisnik = localStorage.getItem('korisnik');
  if (!korisnik) return '';
  try {
    const parsed = JSON.parse(korisnik);
    return parsed.korisnickoIme?.charAt(0).toUpperCase() || '';
  } catch {
    return '';
  }
}

}
