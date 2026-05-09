import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Velo } from 'src/Models/velo';
import { VeloService } from 'src/Services/velo.service';
import { TourService } from 'src/Services/Tour.service';
import { Tour } from 'src/Models/Tour';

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
    private ts: TourService,       // ✅ c'est "ts" pas "tourService"
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadVelos();               // ✅ utiliser la méthode centralisée
  }

  loadVelos() {
    this.vs.GetAllVelos().subscribe((res) => {
      this.dataSource = res.filter(v => v.etat === 0);
    });
  }

  faireUnTour(velo: Velo) {
  const dateStr = prompt('Date de retour prévue (JJ/MM/AAAA) :');
  if (!dateStr) return;

  const [day, month, year] = dateStr.split('/');
  const dateRetourPrevue = new Date(`${year}-${month}-${day}`);

  console.log('Date envoyée:', dateRetourPrevue); // ✅ debug

  if (isNaN(dateRetourPrevue.getTime())) {
    alert('Date invalide !');
    return;
  }

  this.ts.createTour({
    veloId: velo.id,
    dateRetourPrevue: dateRetourPrevue
  }).subscribe({
    next: () => {
      this.snack.open('Tour créé !', 'OK', { duration: 3000 });
      this.loadVelos();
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
}