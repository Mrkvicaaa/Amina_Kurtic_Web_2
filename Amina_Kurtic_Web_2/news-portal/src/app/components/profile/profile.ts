import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html'
})
export class Profile {
  korisnik: any = null;
  staraSifra = '';
  novaSifra = '';

  constructor(private router: Router, private http: HttpClient) {
    const data = localStorage.getItem('korisnik');
    if (!data) {
      this.router.navigate(['/login']);
    } else {
      this.korisnik = JSON.parse(data);
      if (this.korisnik.status !== 'approved') {
        alert('Vaš nalog još nije odobren.');
        this.router.navigate(['/login']);
      }
    }
  }

  zahtjevPromjena() {
    if (!this.staraSifra || !this.novaSifra) {
      alert('Unesite staru i novu šifru.');
      return;
    }

    this.http.post('http://localhost/news-api/request-password.php', {
      user_id: this.korisnik.id,
      stara_sifra: this.staraSifra,
      nova_sifra: this.novaSifra
    }).subscribe({
      next: () => {
        alert('Zahtjev za promjenu šifre poslan.');
        this.staraSifra = '';
        this.novaSifra = '';
      },
      error: () => alert('Greška pri slanju zahtjeva.')
    });
  }
}
