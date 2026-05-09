import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdherentService } from 'src/Services/adherent.service';

@Component({
  selector: 'app-adherent-form',
  templateUrl: './adherent-form.component.html',
  styleUrls: ['./adherent-form.component.css']
})
export class AdherentFormComponent implements OnInit {

  idCourant!: number;
  form!: FormGroup;

  constructor(
    private as: AdherentService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.idCourant = this.activatedRoute.snapshot.params['id'];

    if (this.idCourant) {
      // Mode édition — pré-remplir
      this.as.getAdherentById(this.idCourant).subscribe((a) => {
        this.form = new FormGroup({
          nom:     new FormControl(a.nom,     [Validators.required]),
          prenom:  new FormControl(a.prenom,  [Validators.required]),
          email:   new FormControl(a.email,   [Validators.required, Validators.email]),
          tel:     new FormControl(a.tel,     [Validators.required]),
          adresse: new FormControl(a.adresse, [Validators.required])
        });
      });
    } else {
      // Mode création
      this.form = new FormGroup({
        nom:        new FormControl(null, [Validators.required]),
        prenom:     new FormControl(null, [Validators.required]),
        email:      new FormControl(null, [Validators.required, Validators.email]),
        tel:        new FormControl(null, [Validators.required]),
        adresse:    new FormControl(null, [Validators.required]),
        motDePasse: new FormControl(null, [Validators.required, Validators.minLength(6)])
      });
    }
  }

  sub() {
    if (this.form.invalid) return;

    if (this.idCourant) {
      // Mode édition → PUT /api/adherents/{id}
      this.as.updateAdherent(this.idCourant, this.form.value).subscribe(() => {
        this.router.navigate(['/adherents']);
      });
    } else {
      // ✅ Mode création → POST /api/auth/register
      // Remapper motDePasse → password pour correspondre au RegisterDto .NET
      const { motDePasse, ...reste } = this.form.value;
      const body = {
        ...reste,
        password: motDePasse  // ✅ .NET attend "password" pas "motDePasse"
      };
      this.as.addAdherent(body).subscribe({
        next: () => this.router.navigate(['/adherents']),
        error: (err) => console.error('Erreur création:', err.error)
      });
    }
  }
}