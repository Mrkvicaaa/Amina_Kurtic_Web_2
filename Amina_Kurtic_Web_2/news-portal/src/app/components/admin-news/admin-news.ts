import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-news',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-news.html',
  styleUrls: ['./admin-news.css']
})
export class AdminNews {
  naslov = '';
  kratakOpis = ''; 
  slika: File | null = null;
  poruka = '';

  constructor(private http: HttpClient) {}

  onFileChange(event: any) {
    this.slika = event.target.files[0];
  }

  dodajVijest() {
    if (!this.naslov || !this.kratakOpis) {
      this.poruka = 'Popunite sva polja.';
      return;
    }

    const formData = new FormData();
    formData.append('naslov', this.naslov);
    formData.append('opis', this.kratakOpis); 
    if (this.slika) {
      formData.append('slika', this.slika);
    }

    this.http.post('http://localhost/news-api/add-news.php', formData).subscribe({
      next: (res: any) => {
        this.poruka = res.message || 'Vijest dodana.';
        this.naslov = '';
        this.kratakOpis = '';
        this.slika = null;
      },
      error: () => {
        this.poruka = 'Greška pri dodavanju vijesti.';
      }
    });
  }
}
