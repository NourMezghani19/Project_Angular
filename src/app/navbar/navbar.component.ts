import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/Services/auth.service';
import { AngularFireAuth } from '@angular/fire/compat/auth';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  isAdmin = false;

  constructor(private auth: AuthService, private afAuth: AngularFireAuth) {}

  async ngOnInit() {
    const user = await this.afAuth.currentUser;
    if (user) {
      // Vérifie le custom claim admin
      const token = await user.getIdTokenResult();
      this.isAdmin = token.claims['role'] === 'admin';
    }
  }

  logout() {
    this.auth.logout();
  }
}