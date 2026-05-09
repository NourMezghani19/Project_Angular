import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Velo } from 'src/Models/Velo';
import { VeloService } from 'src/Services/velo.service';
import { TourService } from 'src/Services/tour.service';
import { AuthService } from 'src/Services/auth.service';

@Component({
  selector: 'app-catalogue',
  templateUrl: './catalogue.component.html',
  styleUrls: ['./catalogue.component.css']
})
export class CatalogueComponent implements OnInit {

  dataSource: Velo[] = [];
  chargement = false;

  constructor(
    private vs: VeloService,
    private ts: TourService,
    private auth: AuthService,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    // GetAllVelos() + filtre local etat === 0 (disponible)
    this.vs.GetAllVelos().subscribe((res) => {
      this.dataSource = res.filter(v => v.etat === 0);
    });
  }

  faireUnTour(velo: Velo) {
    const adherentId = this.auth.getUserId();
    this.chargement = true;

    this.ts.faireUnTour(velo.id, adherentId).subscribe({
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