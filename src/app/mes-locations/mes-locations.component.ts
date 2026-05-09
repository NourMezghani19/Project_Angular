import { Component, OnInit } from '@angular/core';
import { Tour } from '../../Models/Tour';
import { TourService } from '../../Services/Tour.service';

@Component({
  selector: 'app-mes-locations',
  templateUrl: './mes-locations.component.html'
})
export class MesLocationsComponent implements OnInit {
  tours: Tour[] = [];
  colonnes = ['velo', 'dateEmprunt','dateRetourPrevue', 'statut'];

  constructor(private tourService: TourService) {}

  ngOnInit() {
  // ✅ Plus besoin de l'ID, le backend lit le JWT
  this.tourService.getToursByAdherent(0).subscribe(data => {
    this.tours = data;
    console.log('Tours reçus:', data); // debug
  });
}

estEnRetard(tour: Tour): boolean {
  // ✅ Adapté aux champs plats
  return tour.dateRetourPrevue != null && new Date(tour.dateRetourPrevue) < new Date();
}}