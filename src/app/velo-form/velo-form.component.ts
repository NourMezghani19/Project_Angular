import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VeloService } from 'src/Services/velo.service';

@Component({
  selector: 'app-velo-form',
  templateUrl: './velo-form.component.html',
  styleUrls: ['./velo-form.component.css']
})
export class VeloFormComponent implements OnInit {

  idCourant!: string;
  form!: FormGroup;

  etats = [
    { valeur: 0, label: 'Disponible' },
    { valeur: 1, label: 'En location' },
    { valeur: 2, label: 'En maintenance' }
  ];

  constructor(
    private vs: VeloService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.idCourant = this.activatedRoute.snapshot.params['id'];

    if (this.idCourant) {
      // Mode édition — pré-remplir
      this.vs.getVeloById(this.idCourant).subscribe((v) => {
        this.form = new FormGroup({
          marque: new FormControl(v.marque,  [Validators.required]),
          couleur: new FormControl(v.couleur, [Validators.required]),
          etat:   new FormControl(v.etat,    [Validators.required])
        });
      });
    } else {
      // Mode création
      this.form = new FormGroup({
        marque: new FormControl(null, [Validators.required]),
        couleur: new FormControl(null, [Validators.required]),
        etat:   new FormControl(0,    [Validators.required])
      });
    }
  }

  sub() {
    if (this.form.invalid) return;

    if (this.idCourant) {
      // Mode édition → PUT
      this.vs.updateVelo(this.idCourant, this.form.getRawValue()).subscribe(() => {
        this.router.navigate(['/velo']);
      });
    } else {
      // Mode création → POST
      this.vs.addVelo(this.form.value).subscribe(() => {
        this.router.navigate(['/velo']);
      });
    }
  }
}