import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = 'http://localhost/news-api/register.php';

  constructor(private http: HttpClient) {}

  register(korisnik: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    
    return this.http.post(this.apiUrl, korisnik, { headers });
  }
}
