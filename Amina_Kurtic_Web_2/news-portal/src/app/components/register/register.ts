import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegisterService } from '../../services/register.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  providers: [RegisterService]
})
export class Register {
  ime = '';
  prezime = '';
  korisnickoIme = '';
  email = '';
  sifra = '';
  potvrdaSifre = '';

  constructor(private registerService: RegisterService) {}

  onSubmit() {
  console.log('onSubmit pokrenut');

  if (
    this.ime &&
    this.prezime &&
    this.korisnickoIme &&
    this.email &&
    this.sifra &&
    this.potvrdaSifre &&
    this.sifra === this.potvrdaSifre
  ) {
    const korisnik = {
      ime: this.ime,
      prezime: this.prezime,
      korisnickoIme: this.korisnickoIme,
      email: this.email,
      sifra: this.sifra
    };

    console.log('Podaci koji se šalju:', korisnik);

    this.registerService.register(korisnik).subscribe({
      next: (res: any) => {
        console.log('Server odgovorio:', res);
        alert(res.message || 'Registracija uspješna.');
      },
      error: (err) => {
        console.error('Greška sa serverom:', err);
        alert(err.error?.message || 'Greška prilikom registracije.');
      }
    });
  } else {
    alert('Molimo ispravite greške u formi.');
  }
}

}
