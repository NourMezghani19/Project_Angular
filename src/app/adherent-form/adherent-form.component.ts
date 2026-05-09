import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AdherentService } from '../../Services/adherent.service';
import { Adherent } from '../../Models/Adherent';

@Component({
  selector: 'app-adherent-form',
  templateUrl: './adherent-form.component.html'
})
export class AdherentFormComponent {
  form: FormGroup;
  modeEdition: boolean;

  constructor(
    private fb: FormBuilder,
    private adherentService: AdherentService,
    private dialogRef: MatDialogRef<AdherentFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Adherent | null
  ) {
    this.modeEdition = !!data;
    this.form = this.fb.group({
      nom:        [data?.nom || '',     Validators.required],
      prenom:     [data?.prenom || '',  Validators.required],
      email:      [data?.email || '',   [Validators.required, Validators.email]],
      tel:        [data?.tel || '',     Validators.required],
      adresse:    [data?.adresse || '', Validators.required],
      motDePasse: ['', this.modeEdition ? [] : [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    const adherent = this.form.value as Adherent;
    if (this.modeEdition) {
      this.adherentService.update(this.data!.id, adherent).subscribe(() => this.dialogRef.close(true));
    } else {
      this.adherentService.create(adherent).subscribe(() => this.dialogRef.close(true));
    }
  }
}