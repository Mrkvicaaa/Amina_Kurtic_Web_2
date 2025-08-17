import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  providers: [LoginService]
})
export class Login {
  korisnickoIme = '';
  sifra = '';

  constructor(private loginService: LoginService, private router: Router) {}

  onLogin() {
    if (!this.korisnickoIme || !this.sifra) {
      alert('Unesite korisničko ime i šifru.');
      return;
    }

    this.loginService.login({ korisnickoIme: this.korisnickoIme, sifra: this.sifra }).subscribe({
  next: (res: any) => {
    alert(res.message);
    localStorage.setItem('korisnik', JSON.stringify({
      id: res.userId,
      korisnickoIme: this.korisnickoIme,
      role: res.role,
      status: res.status,
      created_at: res.created_at
    }));
    this.router.navigate(['/']);
  },
  error: (err: any) => {
    alert(err.error?.message || 'Greška pri loginu.');
  }
});

  }
}
