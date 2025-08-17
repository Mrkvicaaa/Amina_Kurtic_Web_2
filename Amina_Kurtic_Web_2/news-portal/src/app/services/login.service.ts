import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class LoginService {    
  private apiUrl = 'http://localhost/news-api/login.php';

  constructor(private http: HttpClient) {}

  login(podaci: any) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.apiUrl, podaci, { headers });
  }
}
