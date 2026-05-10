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
  ];

  constructor(
    private vs: VeloService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}


  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        // On stocke le résultat (Base64) directement dans le champ imageUrl du formulaire
        this.form.patchValue({
          imageUrl: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  }

  ngOnInit(): void {
    this.idCourant = this.activatedRoute.snapshot.params['id'];

    if (this.idCourant) {
      this.vs.getVeloById(this.idCourant).subscribe((v) => {
        this.form = new FormGroup({
          marque: new FormControl(v.marque,  [Validators.required]),
          couleur: new FormControl(v.couleur, [Validators.required]),
          etat:   new FormControl(v.etat,    [Validators.required]),
          imageUrl: new FormControl(v.imageUrl)
        });
      });
    } else {
      this.form = new FormGroup({
        marque: new FormControl(null, [Validators.required]),
        couleur: new FormControl(null, [Validators.required]),
        etat:   new FormControl(0,    [Validators.required]),
        imageUrl: new FormControl(null)
      });
    }
  }

  sub() {
    if (this.form.invalid) return;

    if (this.idCourant) {
      this.vs.updateVelo(this.idCourant, this.form.getRawValue()).subscribe(() => {
        this.router.navigate(['/velo']);
      });
    } else {
      this.vs.addVelo(this.form.value).subscribe(() => {
        this.router.navigate(['/velo']);
      });
    }
  }
}