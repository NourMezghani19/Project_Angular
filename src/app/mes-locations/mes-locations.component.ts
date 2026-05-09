import { Component, OnInit } from '@angular/core';
import { Tour } from '../../Models/Tour';
import { TourService } from '../../Services/tour.service';

@Component({
  selector: 'app-mes-locations',
  templateUrl: './mes-locations.component.html'
})
export class MesLocationsComponent implements OnInit {
  tours: Tour[] = [];
  colonnes = ['velo', 'dateEmprunt', 'dateRetour', 'statut'];

  constructor(private tourService: TourService) {}

  ngOnInit() {
    const adherentId = Number(localStorage.getItem('userId') || 1);
    this.tourService.getToursByAdherent(adherentId).subscribe(data => this.tours = data);
  }

  estEnRetard(tour: Tour): boolean {
    return new Date(tour.dateRetour) < new Date() && tour.velo?.etat === 1;
  }
}