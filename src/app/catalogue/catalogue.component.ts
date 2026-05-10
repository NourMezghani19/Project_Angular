import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Velo } from 'src/Models/velo';
import { VeloService } from 'src/Services/velo.service';
import { TourService } from 'src/Services/Tour.service';
import { Tour } from 'src/Models/Tour';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { ReservationModalComponent } from '../reservation-modal/reservation-modal.component';

@Component({
  selector: 'app-catalogue',
  templateUrl: './catalogue.component.html',
  styleUrls: ['./catalogue.component.css']
})
export class CatalogueComponent implements OnInit {
  displayedColumns: string[] = ['image', 'id', 'marque', 'couleur', 'etat', 'actions'];
  dataSource = new MatTableDataSource<Velo>([]);
  chargement = false;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(
    private vs: VeloService,
    private ts: TourService,    
    private snack: MatSnackBar,
    private dialog: MatDialog // Injectez le service MatDialo
  ) {}

  ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.loadVelos();              
  }

  loadVelos() {
    this.vs.GetAllVelos().subscribe((res) => {
    this.dataSource.data = res.filter(v => v.etat === 0);
    });
  }

  faireUnTour(velo: Velo) {
  const dialogRef = this.dialog.open(ReservationModalComponent, {
    width: '350px'
  });

  dialogRef.afterClosed().subscribe(dateStr => {
    if (!dateStr) return;

    const [day, month, year] = dateStr.split('/');
    const dateRetourPrevue = new Date(`${year}-${month}-${day}`);

    if (isNaN(dateRetourPrevue.getTime())) {
      this.snack.open('Date invalide !', 'OK', { duration: 3000 });
      return;
    }

    this.chargement = true;
    this.ts.createTour({
      veloId: velo.id,
      dateRetourPrevue: dateRetourPrevue
    })
    .subscribe({ 
      next: () => {
        this.snack.open('Réservation réussie !', 'OK', { duration: 3000 });
        this.loadVelos();
        this.chargement = false;
      },
      error: () => this.chargement = false
    });
  });
}

  estEnRetard(tour: Tour): boolean {
    return !!tour.dateRetourPrevue
      && new Date(tour.dateRetourPrevue) < new Date()
      && !tour.dateRetour;
  }
}