import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, NgIf, RouterModule, RouterLinkWithHref],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  vijesti: any[] = [];
  filtriraneVijesti: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.ucitajVijesti();
  }

  ucitajVijesti() {
    this.http.get<any[]>('http://localhost/news-api/get-news.php').subscribe({
      next: data => {
        this.vijesti = data;
        this.filtriraneVijesti = [...this.vijesti];
      },
      error: () => alert('Greška pri učitavanju vijesti.')
    });
  }

  onSearch(event: Event) {
    const unos = (event.target as HTMLInputElement).value.toLowerCase();
    this.filtriraneVijesti = this.vijesti.filter(v =>
      v.naslov.toLowerCase().includes(unos) || v.opis.toLowerCase().includes(unos)
    );
  }

  onDateFilter(event: Event) {
    const datum = (event.target as HTMLInputElement).value;
    this.filtriraneVijesti = this.vijesti.filter(v => v.datum === datum);
  }
}
