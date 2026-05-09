import { Component, OnInit } from '@angular/core';
import { VeloService } from 'src/Services/velo.service';
import { TourService } from 'src/Services/Tour.service';
import { ChartDataset, ChartOptions } from 'chart.js';
import { Tour } from 'src/Models/Tour';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  nbDisponibles: number = 0;
  nbLoues: number = 0;
  nbMaintenance: number = 0;
  NbVelos: number = 0;
  NbTours: number = 0;

  VeloTour: number = 0;
  VeloNonTour: number = 0;

  chartData: ChartDataset[] = [{
    data: [],
    backgroundColor: ['#4caf50', '#2196f3']
  }];
  chartLabelsPie: string[] = ['Disponibles', 'En location'];

  chartDatadoughnut: ChartDataset[] = [{ data: [] }];
  chartLabelsdoughnut: string[] = [];

  chartDataBar: ChartDataset[] = [{
    data: [],
    backgroundColor: ['#e91e63', '#9c27b0'],
    label: 'Vélos'
  }];
  chartLabelsBar: string[] = ['En tour', 'Non en tour'];

  chartDataAdherent: ChartDataset[] = [{
    data: [],
    backgroundColor: '#3f51b5',
    label: 'Nb de tours'
  }];
  chartLabelsAdherent: string[] = [];

  chartOptions: ChartOptions = { responsive: true };

  constructor(
    private vs: VeloService,
    private ts: TourService
  ) {}

  ngOnInit(): void {

    this.vs.GetAllVelos().subscribe((velos: any[]) => {
      this.NbVelos = velos.length;

      this.nbDisponibles = velos.filter(v => v.etat === 0).length;
      this.nbLoues       = velos.filter(v => v.etat === 1).length;
      this.nbMaintenance = velos.filter(v => v.etat === 2).length;

      this.VeloTour    = velos.filter(v => v.etat === 1).length;
      this.VeloNonTour = velos.filter(v => v.etat === 0).length; 

      this.chartData = [{
        data: [this.nbDisponibles, this.nbLoues],
        backgroundColor: ['#4caf50', '#2196f3']
      }];

      this.chartDataBar = [{
        data: [this.VeloTour, this.VeloNonTour],
        backgroundColor: ['#e91e63', '#9c27b0'],
        label: 'Vélos'
      }];
    });

    this.ts.GetAllTours().subscribe((tours: Tour[]) => {
      this.NbTours = tours.length;

      const adherents = [...new Set(tours.map(t => t.adherentNom))];
      this.chartLabelsdoughnut = adherents;
      this.chartDatadoughnut = [{
        data: adherents.map(nom => tours.filter(t => t.adherentNom === nom).length)
      }];

      this.chartLabelsAdherent = adherents;
      this.chartDataAdherent = [{
        data: adherents.map(nom => tours.filter(t => t.adherentNom === nom).length),
        backgroundColor: '#3f51b5',
        label: 'Nb de tours'
      }];
    });
  }
}