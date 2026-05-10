import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-reservation-modal',
  templateUrl: './reservation-modal.component.html',
  styles: ['.full-width { width: 100%; margin-top: 10px; }']
})
export class ReservationModalComponent {
  dateStr: string = '';

  constructor(public dialogRef: MatDialogRef<ReservationModalComponent>) {}

  onNoClick(): void {
    this.dialogRef.close();
  }

  confirm(): void {
    this.dialogRef.close(this.dateStr);
  }
}