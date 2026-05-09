import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tour } from '../Models/Tour';

@Injectable({ providedIn: 'root' })
export class TourService {
  private apiUrl = 'https://localhost:60043/api/tours';
  constructor(private http: HttpClient) {}

  GetAllTours(): Observable<Tour[]> {
    return this.http.get<Tour[]>(this.apiUrl);
  }

  getToursByAdherent(adherentId: number): Observable<Tour[]> {
    return this.http.get<Tour[]>(`${this.apiUrl}/adherent/${adherentId}`);
  }

  faireUnTour(veloId: string, adherentId: number): Observable<Tour> {
    return this.http.post<Tour>(this.apiUrl, { veloId, adherentId });
  }

  validerRetour(tourId: number): Observable<Tour> {
    return this.http.put<Tour>(`${this.apiUrl}/${tourId}/retour`, {});
  }
}