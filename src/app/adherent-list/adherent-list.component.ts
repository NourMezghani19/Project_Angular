import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AdherentService } from 'src/Services/adherent.service';
import { TourService } from 'src/Services/Tour.service';
import { Adherent } from 'src/Models/Adherent';
import { Tour } from 'src/Models/Tour';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-adherent-list',
  templateUrl: './adherent-list.component.html',
  styleUrls: ['./adherent-list.component.css']
})
export class AdherentListComponent implements OnInit {

  displayedColumns: string[] = ['id', 'nom', 'email', 'tel', 'adresse', 'nbVeloEncours', 'actions'];
  dataSource = new MatTableDataSource<Adherent>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator ;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private as: AdherentService,
    private ts: TourService,
    private dialog: MatDialog
  ) {}

  
   ngOnInit() {
    this.fetch();
    this.loadData();

  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  fetch() {
     this.as.GetAllAdherents().subscribe((res) => {
      this.dataSource.data = res;
    });
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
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