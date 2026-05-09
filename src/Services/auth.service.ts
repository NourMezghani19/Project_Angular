import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AngularFireAuth } from '@angular/fire/compat/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private afAuth: AngularFireAuth, private router: Router) {}

  // Login uniquement Firebase — plus d'appel localhost
  signInWithEmailAndPassword(email: string, password: string) {
    return this.afAuth.signInWithEmailAndPassword(email, password);
  }

  logout() {
    this.afAuth.signOut().then(() => this.router.navigate(['/login']));
  }

  isLoggedIn(): Promise<boolean> {
    return new Promise(resolve => {
      this.afAuth.onAuthStateChanged(user => resolve(!!user));
    });
  }

  async getToken(): Promise<string | null> {
    const user = await this.afAuth.currentUser;
    return user ? user.getIdToken() : null;
  }
}