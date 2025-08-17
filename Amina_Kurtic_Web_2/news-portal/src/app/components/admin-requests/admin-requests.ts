import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-admin-requests',
  standalone: true,
  imports: [CommonModule, NgFor],
  templateUrl: './admin-requests.html'
})
export class AdminRequests implements OnInit {
  pendingUsers: any[] = [];
  passwordRequests: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.ucitajZahtjeve();
  }

  ucitajZahtjeve() {
    this.http.get<any>('http://localhost/news-api/admin-get-requests.php').subscribe({
      next: data => {
        this.pendingUsers = data.pendingUsers;
        this.passwordRequests = data.passwordRequests;
      },
      error: () => alert('Greška pri učitavanju zahtjeva.')
    });
  }

  odobriKorisnika(id: number) {
    this.http.post('http://localhost/news-api/admin-approve-user.php',
      JSON.stringify({ user_id: id }),
      { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }
    ).subscribe({
      next: () => {
        alert('Korisnik odobren.');
        this.ucitajZahtjeve();
      },
      error: () => alert('Greška pri odobravanju korisnika.')
    });
  }

 odobriSifru(userId: number) {
  this.http.post('http://localhost/news-api/admin-approve-password.php', { user_id: userId })
    .subscribe({
      next: () => {
        alert('Šifra promijenjena.');
        this.ucitajZahtjeve();
      },
      error: () => alert('Greška pri odobravanju promjene šifre.')
    });
}

}
