import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';
import { Velo } from 'src/Models/Velo';

@Injectable({
  providedIn: 'root'
})
export class VeloService {

  private url = environment.apiUrl + '/velos';

  constructor(private http: HttpClient) {}

  // GET /api/velos
  GetAllVelos(): Observable<Velo[]> {
    return this.http.get<Velo[]>(this.url);
  }

  // GET /api/velos/{id}
  getVeloById(id: string): Observable<Velo> {
    return this.http.get<Velo>(`${this.url}/${id}`);
  }

  // POST /api/velos
  addVelo(v: Velo): Observable<void> {
    return this.http.post<void>(this.url, v);
  }

  // PUT /api/velos/{id}
  updateVelo(id: string, v: Velo): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, v);
  }

  // DELETE /api/velos/{id}
  deleteVelo(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}