import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AdherentService } from 'src/Services/adherent.service';
import { Adherent } from 'src/Models/Adherent';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-adherent-list',
  templateUrl: './adherent-list.component.html',
  styleUrls: ['./adherent-list.component.css']
})
export class AdherentListComponent implements OnInit {

  displayedColumns: string[] = ['id', 'nom', 'email', 'tel', 'adresse', 'nbVeloEncours', 'actions'];
  dataSource: Adherent[] = [];

  constructor(private as: AdherentService, private dialog: MatDialog) {}

  ngOnInit() {
    this.as.GetAllAdherents().subscribe((res) => {
      this.dataSource = res;
    });
  }

  delete(id: number) {
    let x = this.dialog.open(ConfirmDialogComponent);
    x.afterClosed().subscribe((res) => {
      if (res) {
        this.as.deleteAdherent(id).subscribe(() => {
          this.as.GetAllAdherents().subscribe((res) => {
            this.dataSource = res;
          });
        });
      }
    });
  }
}