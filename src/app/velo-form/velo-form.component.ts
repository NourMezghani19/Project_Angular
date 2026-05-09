import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { VeloService } from '../../Services/velo.service';
import { Velo } from '../../Models/Velo';

@Component({
  selector: 'app-velo-form',
  templateUrl: './velo-form.component.html'
})
export class VeloFormComponent implements OnInit {
  form: FormGroup;
  modeEdition: boolean;

  etats = [
    { valeur: 0, label: 'Disponible' },
    { valeur: 1, label: 'En location' },
    { valeur: 2, label: 'En maintenance' }
  ];

  constructor(
    private fb: FormBuilder,
    private veloService: VeloService,
    private dialogRef: MatDialogRef<VeloFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Velo | null
  ) {
    this.modeEdition = !!data;
    this.form = this.fb.group({
      id:     [data?.id || '', Validators.required],
      marque: [data?.marque || '', Validators.required],
      couleur:[data?.couleur || '', Validators.required],
      etat:   [data?.etat ?? 0, Validators.required]
    });
    // En mode édition, l'ID ne peut pas être modifié
    if (this.modeEdition) this.form.get('id')?.disable();
  }

  ngOnInit() {}

  onSubmit() {
    if (this.form.invalid) return;
    const velo = this.form.getRawValue() as Velo;

    if (this.modeEdition) {
      this.veloService.update(velo.id, velo).subscribe(() => this.dialogRef.close(true));
    } else {
      this.veloService.create(velo).subscribe(() => this.dialogRef.close(true));
    }
  }

  annuler() {
    this.dialogRef.close(false);
  }
}