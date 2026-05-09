import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/Services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private As: AuthService, private router: Router) {}

  login() {
    this.As.signInWithEmailAndPassword(this.email, this.password)
      .then(() => {
        this.router.navigate(['/catalogue']);
      })
      .catch((error: any) => {
        console.error('Erreur Firebase:', error.code);
        this.errorMessage = 'Email ou mot de passe incorrect.';
      });
  }
}