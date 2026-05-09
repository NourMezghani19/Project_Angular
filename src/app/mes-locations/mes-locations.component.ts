import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Tour } from 'src/Models/Tour';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TourService } from 'src/Services/Tour.service';
@Component({
  selector: 'app-mes-locations',
  templateUrl: './mes-locations.component.html',
  styleUrls: ['./mes-locations.component.css']
})


export class MesLocationsComponent implements OnInit {

  tours: Tour[] = [];
  filtre: 'tous' | 'encours' | 'rendus' = 'tous';
  colonnes = ['velo', 'dateEmprunt', 'dateRetourPrevue', 'statut', 'actions'];

  // ✅ MatTableDataSource pour filter + pagination + sort
  dataSource = new MatTableDataSource<Tour>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private tourService: TourService,
    private snack: MatSnackBar
  ) {}

  ngOnInit() { this.loadTours(); }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadTours() {
    this.tourService.getToursByAdherent(0).subscribe({
      next: (data) => {
        this.tours = data;
        this.appliquerFiltre();
      },
      error: (err: any) => {
        this.snack.open('Erreur lors du chargement', 'OK', { duration: 3000 });
      }
    });
  }

  appliquerFiltre() {
    let filtres = [...this.tours];
    if (this.filtre === 'encours') filtres = filtres.filter(t => !t.dateRetour);
    if (this.filtre === 'rendus')  filtres = filtres.filter(t => !!t.dateRetour);
    this.dataSource.data = filtres; // ✅ met à jour le tableau
  }

  setFiltre(f: 'tous' | 'encours' | 'rendus') {
    this.filtre = f;
    this.appliquerFiltre();
  }

  // ✅ Filtre texte sur le tableau
  applyFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.dataSource.filter = val.trim().toLowerCase();
  }

  rendreVelo(tourId: number) {
    this.tourService.validerRetour(tourId).subscribe({
      next: () => {
        this.snack.open('Vélo rendu !', 'OK', { duration: 3000 });
        this.loadTours();
      },
      error: (err: any) => {
        this.snack.open(err?.error?.message || 'Erreur', 'OK', { duration: 3000 });
      }
    });
  }

  estEnRetard(tour: Tour): boolean {
    return !!tour.dateRetourPrevue
      && new Date(tour.dateRetourPrevue) < new Date()
      && !tour.dateRetour;
  }

  estEnCours(tour: Tour): boolean { return !tour.dateRetour; }

  get nbEnCours(): number { return this.tours.filter(t => !t.dateRetour).length; }
  get nbRendus(): number  { return this.tours.filter(t => !!t.dateRetour).length; }
}