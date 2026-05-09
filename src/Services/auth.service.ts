import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { environment } from '../environment/environment';

interface AuthResponse {
  token: string;
  role: string;
  userId: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private url = environment.apiUrl + '/auth';

  constructor(private http: HttpClient, private router: Router) {}

  // POST /api/auth/login
  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.url + '/login', { email, password })
      .pipe(tap(res => this.saveSession(res)));
  }

  // POST /api/auth/register — correspond à ton RegisterDto .NET
  register(data: {
    nom: string;
    prenom: string;
    email: string;
    password: string;
    tel: string;
    adresse: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.url + '/register', data)
      .pipe(tap(res => this.saveSession(res))); // connecte auto après inscription
  }

  // Méthode privée partagée login + register
  private saveSession(res: AuthResponse) {
    localStorage.setItem('token',  res.token);
    localStorage.setItem('role',   res.role);
    localStorage.setItem('userId', res.userId.toString());
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean     { return !!localStorage.getItem('token'); }
  getToken(): string | null { return localStorage.getItem('token'); }
  getRole(): string | null  { return localStorage.getItem('role'); }
  getUserId(): number       { return Number(localStorage.getItem('userId') || 0); }
  isAdmin(): boolean        { return this.getRole() === 'admin'; }
  getAuthHeaders()          { return { headers: { Authorization: `Bearer ${this.getToken()}` } }; }
}