import { Component } from '@angular/core';
import { AuthService } from 'src/Services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {

  // ✅ Plus besoin de ngOnInit ni de AngularFireAuth
  // auth.isAdmin() lit directement le localStorage mis à jour au login

  constructor(public auth: AuthService) {}

  logout() {
    this.auth.logout();
  }
}