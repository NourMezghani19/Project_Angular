import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Velo } from '../../Models/Velo';
import { VeloService } from '../../Services/velo.service';
import { TourService } from '../../Services/tour.service';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-catalogue',
  templateUrl: './catalogue.component.html'
})
export class CatalogueComponent implements OnInit {
  velos: Velo[] = [];
  chargement = false;

  constructor(
    private veloService: VeloService,
    private tourService: TourService,
    public auth: AuthService,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.veloService.getDisponibles().subscribe(data => this.velos = data);
  }

  faireUnTour(velo: Velo) {
    // L'ID de l'adhérent devrait venir du token décodé
    // Pour simplifier on utilise un ID stocké au login
    const adherentId = Number(localStorage.getItem('userId') || 1);
    this.chargement = true;
    this.tourService.faireUnTour(velo.id, adherentId).subscribe({
      next: () => {
        this.snack.open(`Tour commencé avec ${velo.marque} !`, 'OK', { duration: 3000 });
        velo.etat = 1; // Mise à jour locale
        this.chargement = false;
      },
      error: () => {
        this.snack.open('Erreur lors du tour', 'OK', { duration: 3000 });
        this.chargement = false;
      }
    });
  }
}