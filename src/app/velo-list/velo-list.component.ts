import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { VeloService } from 'src/Services/velo.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Velo } from 'src/Models/velo';

@Component({
  selector: 'app-velo-list',
  templateUrl: './velo-list.component.html',
  styleUrls: ['./velo-list.component.css']
})
export class VeloListComponent implements OnInit {

  displayedColumns: string[] = ['id', 'marque', 'couleur', 'etat', 'actions'];
  dataSource: Velo[] = [];

  constructor(private vs: VeloService, private dialog: MatDialog) {}

  ngOnInit() {
    this.vs.GetAllVelos().subscribe((res) => {
      this.dataSource = res;
    });
  }

  getEtatLabel(etat: number): string {
    return etat === 0 ? 'Disponible' : etat === 1 ? 'En location' : 'Maintenance';
  }

  delete(id: string) {
    let x = this.dialog.open(ConfirmDialogComponent);
    x.afterClosed().subscribe((res) => {
      if (res) {
        this.vs.deleteVelo(id).subscribe(() => {
          this.vs.GetAllVelos().subscribe((res) => {
            this.dataSource = res;
          });
        });
      }
    });
  }
}