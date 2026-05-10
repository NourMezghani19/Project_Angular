import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AdherentService } from 'src/Services/adherent.service';
import { TourService } from 'src/Services/Tour.service';
import { Adherent } from 'src/Models/Adherent';
import { Tour } from 'src/Models/Tour';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-adherent-list',
  templateUrl: './adherent-list.component.html',
  styleUrls: ['./adherent-list.component.css']
})
export class AdherentListComponent implements OnInit {

  displayedColumns: string[] = ['id', 'nom', 'email', 'tel', 'adresse', 'nbVeloEncours', 'actions'];
  dataSource = new MatTableDataSource<Adherent>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator ;

  constructor(
    private as: AdherentService,
    private ts: TourService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.loadData();
  }

  loadData() {
    this.as.GetAllAdherents().subscribe((adherents: Adherent[]) => {
      this.ts.GetAllTours().subscribe((tours: Tour[]) => {
                this.dataSource.data = adherents
        .filter(a => a.role !== 'admin')  
        .map(a => ({...a,nbVeloEncours: tours
          .filter(t => t.adherentId === a.id && !t.dateRetour).length
        }));

      });
    });
  }

  delete(id: number) {
  let x = this.dialog.open(ConfirmDialogComponent, {
      data: {
        message: 'Voulez-vous vraiment supprimer ce adhérent ?'
      }
    });
      x.afterClosed().subscribe((res) => {
      if (res) {
        this.as.deleteAdherent(id).subscribe(() => {
          this.loadData(); 
        });
      }
    });
  }
}