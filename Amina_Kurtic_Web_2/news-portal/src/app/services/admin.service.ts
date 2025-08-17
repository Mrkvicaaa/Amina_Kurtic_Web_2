import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private approveUserUrl = 'http://localhost/news-api/admin-approve-user.php';
  private approvePasswordUrl = 'http://localhost/news-api/admin-approve-password.php';

  constructor(private http: HttpClient) {}

  approveUser(id: number) {
    return this.http.post(this.approveUserUrl, { id });
  }

  approvePassword(id: number, novaSifra: string) {
    return this.http.post(this.approvePasswordUrl, { id, novaSifra });
  }
}
