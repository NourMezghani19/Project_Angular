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
    // ✅ getAll() + filtre local — pas besoin d'endpoint /disponibles
    this.veloService.getAll().subscribe(data => {
      this.velos = data.filter(v => v.etat === 0);
    });
  }

  faireUnTour(velo: Velo) {
    const adherentId = this.auth.getUserId();
    this.chargement = true;
    this.tourService.faireUnTour(velo.id, adherentId).subscribe({
      next: () => {
        this.snack.open(`Tour commencé avec ${velo.marque} !`, 'OK', { duration: 3000 });
        velo.etat = 1; // mise à jour locale immédiate
        this.chargement = false;
      },
      error: () => {
        this.snack.open('Erreur lors du tour', 'OK', { duration: 3000 });
        this.chargement = false;
      }
    });
  }
}