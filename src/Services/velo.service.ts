import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';
import { Velo } from 'src/Models/Velo';

@Injectable({ providedIn: 'root' })
export class VeloService {
  private apiUrl = 'https://localhost:60043/api/velos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Velo[]> {
    return this.http.get<Velo[]>(this.apiUrl);
  }

  getDisponibles(): Observable<Velo[]> {
    return this.http.get<Velo[]>(this.apiUrl + '/disponibles');
  }

  getById(id: string): Observable<Velo> {
    return this.http.get<Velo>(`${this.apiUrl}/${id}`);
  }

  create(velo: Velo): Observable<Velo> {
    return this.http.post<Velo>(this.apiUrl, velo);
  }

  update(id: string, velo: Velo): Observable<Velo> {
    return this.http.put<Velo>(`${this.apiUrl}/${id}`, velo);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}