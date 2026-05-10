import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { VeloService } from 'src/Services/velo.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Velo } from 'src/Models/velo';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-velo-list',
  templateUrl: './velo-list.component.html',
  styleUrls: ['./velo-list.component.css']
})
export class VeloListComponent implements OnInit {

  displayedColumns: string[] = ['image', 'id', 'marque', 'couleur', 'etat', 'actions'];
  dataSource = new MatTableDataSource<Velo>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  constructor(private vs: VeloService, private dialog: MatDialog) {}

  ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.vs.GetAllVelos().subscribe((res) => {
      this.dataSource.data = res;
    });
  }

  getEtatLabel(etat: number): string {
    return etat === 0 ? 'Disponible' : etat === 1 ? 'En location' : 'Maintenance';
  }

  delete(id: string) {
    let x = this.dialog.open(ConfirmDialogComponent, {
    data: {
      message: 'Voulez-vous vraiment supprimer ce vélo ?'
    }
  });
    x.afterClosed().subscribe((res) => {
      if (res) {
        this.vs.deleteVelo(id).subscribe(() => {
          this.vs.GetAllVelos().subscribe((res) => {
            this.dataSource.data = res;
          });
        });
      }
    });
  }
}