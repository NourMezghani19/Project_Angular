import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Adherent } from 'src/Models/Adherent';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class AdherentService {

  private url = environment.apiUrl + '/adherents';

  constructor(private http: HttpClient) {}

  GetAllAdherents(): Observable<Adherent[]> {
    return this.http.get<Adherent[]>(this.url);
  }

  getAdherentById(id: number): Observable<Adherent> {
    return this.http.get<Adherent>(`${this.url}/${id}`);
  }

  addAdherent(a: any): Observable<void> {
    return this.http.post<void>(environment.apiUrl + '/auth/register', a);
  }

  updateAdherent(id: number, a: Adherent): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, a);
  }

  deleteAdherent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}