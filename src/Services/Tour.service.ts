import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tour } from '../Models/Tour';
import { environment } from 'src/environment/environment';


@Injectable({ providedIn: 'root' })
export class TourService {
  constructor(private http: HttpClient) {}
  // Tour.service.ts
  private apiUrl = environment.apiUrl + '/Tours';


GetAllTours(): Observable<Tour[]> {
  return this.http.get<Tour[]>(this.apiUrl);
}

 
  createTour(dto: { veloId: string; dateRetourPrevue: Date }): Observable<Tour> {
    return this.http.post<Tour>(this.apiUrl, dto);
  }


  faireUnTour(veloId: string, adherentId: number): Observable<Tour> {
    return this.http.post<Tour>(this.apiUrl, { veloId, adherentId });
  }

  validerRetour(tourId: number): Observable<Tour> {
    return this.http.put<Tour>(`${this.apiUrl}/${tourId}/retour`, {});
  }
  getToursByAdherent(adherentId: number): Observable<Tour[]> {
  return this.http.get<Tour[]>(`${this.apiUrl}/mes-locations`);}
}