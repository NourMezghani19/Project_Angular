import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Adherent } from '../Models/Adherent';
import { environment } from '../environment/environment';

@Injectable({ providedIn: 'root' })
export class AdherentService {
  private url = environment.apiUrl + '/adherents';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Adherent[]> {
    return this.http.get<Adherent[]>(this.url);
  }

  getById(id: number): Observable<Adherent> {
    return this.http.get<Adherent>(`${this.url}/${id}`);
  }

  create(a: Adherent): Observable<Adherent> {
    return this.http.post<Adherent>(this.url, a);
  }

  update(id: number, a: Adherent): Observable<Adherent> {
    return this.http.put<Adherent>(`${this.url}/${id}`, a);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}