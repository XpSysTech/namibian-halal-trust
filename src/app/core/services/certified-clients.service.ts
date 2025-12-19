import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CertifiedClient, CertifiedClientsResponse } from '../model/certified-client.model/certified-client.model.component';

@Injectable({ providedIn: 'root' })
export class CertifiedClientsService {
  // Swap this for your API endpoint later:
  // private readonly baseUrl = 'https://api.yourdomain.com';
  private readonly mockUrl = 'assets/data/certified-clients.mock.json';

  constructor(private http: HttpClient) {}

  /** Returns the full payload (meta + clients) */
  getCertifiedClients(): Observable<CertifiedClientsResponse> {
    return this.http.get<CertifiedClientsResponse>(this.mockUrl);
  }

  /** Convenience method: returns only the table rows */
  getClients(): Observable<CertifiedClient[]> {
    return this.getCertifiedClients().pipe(map(res => res.clients));
  }

  /** (Optional) later: verify certificate by number or client name
   * Replace mock with API call when ready.
   */
  searchClients(query: string): Observable<CertifiedClient[]> {
    const q = query.trim().toLowerCase();
    return this.getClients().pipe(
      map(clients =>
        clients.filter(c =>
          c.certificationNumber.toLowerCase().includes(q) ||
          c.clientName.toLowerCase().includes(q)
        )
      )
    );
  }
}
