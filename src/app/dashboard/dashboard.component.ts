import { Component, OnInit } from '@angular/core';
import { VeloService } from 'src/Services/velo.service';
import { ChartDataset, ChartOptions } from 'chart.js';
import { TourService } from 'src/Services/Tour.service';
import { Tour } from 'src/Models/Tour';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  // ===== Compteurs
  nbDisponibles: number = 0;
  nbLoues: number = 0;
  nbMaintenance: number = 0;

  NbVelos: number = 0;
  NbTours: number = 0;

  // ===== PIE CHART (état des vélos : disponible / loué / maintenance)
  chartData: ChartDataset[] = [
    {
      data: [],
      backgroundColor: ['#4caf50', '#2196f3', '#ff9800']
    }
  ];

  chartLabelsPie: string[] = ['Disponibles', 'En location', 'En maintenance'];

  // ===== DOUGHNUT CHART (locations par adhérent)
  chartDatadoughnut: ChartDataset[] = [
    {
      data: []
    }
  ];

  chartLabelsdoughnut: String[] = [];

  chartOptions: ChartOptions = {
    responsive: true
  };

  constructor(
    private vs: VeloService,
    private ts: TourService
  ) {}

  ngOnInit(): void {

    // ===== Pie chart — état de la flotte
    this.vs.GetAllVelos().subscribe((velos: any[]) => {

      this.NbVelos = velos.length;

      this.nbDisponibles  = velos.filter(v => v.etat === 0).length;
      this.nbLoues        = velos.filter(v => v.etat === 1).length;
      this.nbMaintenance  = velos.filter(v => v.etat === 2).length;

      this.chartData = [
        {
          data: [this.nbDisponibles, this.nbLoues, this.nbMaintenance],
          backgroundColor: ['#4caf50', '#2196f3', '#ff9800']
        }
      ];
    });

    // ===== Doughnut chart — locations par adhérent
    this.ts.GetAllTours().subscribe((tours: Tour[]) => {

      this.NbTours = tours.length;

      // Récupère les noms uniques des adhérents
      const adherents = [
        ...new Set(tours.map(t => `${t.adherent?.prenom} ${t.adherent?.nom}`))
      ];

      this.chartLabelsdoughnut = adherents;

      // Compte le nombre de locations par adhérent
      const counts = adherents.map(
        nom => tours.filter(t => `${t.adherent?.prenom} ${t.adherent?.nom}` === nom).length
      );

      this.chartDatadoughnut = [{ data: counts }];
    });
  }
}