import { Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { VeloService } from '../../Services/velo.service';
import { TourService } from '../../Services/tour.service';
import { Tour } from '../../Models/Tour';

@Component({
  selector: 'app-dashboard-pie',
  templateUrl: './dashboard-pie.component.html'
})
export class DashboardPieComponent implements OnInit {

  // --- Pie Chart : vélos disponibles vs loués ---
  pieData: ChartData<'pie', number[], string> = {
    labels: ['Disponibles', 'En location', 'En maintenance'],
    datasets: [{ data: [0, 0, 0], backgroundColor: ['#4caf50', '#2196f3', '#ff9800'] }]
  };
  pieOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  };

  // --- Bar Chart : locations par adhérent ---
  barData: ChartData<'bar'> = {
    labels: [],
    datasets: [{ data: [], label: 'Nombre de locations', backgroundColor: '#3f51b5' }]
  };
  barOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: { legend: { display: false } }
  };

  constructor(
    private veloService: VeloService,
    private tourService: TourService
  ) {}

  ngOnInit() {
    // Pie Chart
    this.veloService.getAll().subscribe(velos => {
      const dispo = velos.filter(v => v.etat === 0).length;
      const loues = velos.filter(v => v.etat === 1).length;
      const maint = velos.filter(v => v.etat === 2).length;
      this.pieData = {
        ...this.pieData,
        datasets: [{ data: [dispo, loues, maint], backgroundColor: ['#4caf50', '#2196f3', '#ff9800'] }]
      };
    });

    // Bar Chart
    this.tourService.getAll().subscribe((tours: Tour[]) => {
      const compteur: { [key: string]: number } = {};
      tours.forEach(t => {
        const nom = `${t.adherent?.prenom} ${t.adherent?.nom}`;
        compteur[nom] = (compteur[nom] || 0) + 1;
      });
      this.barData = {
        labels: Object.keys(compteur),
        datasets: [{ data: Object.values(compteur), label: 'Locations', backgroundColor: '#3f51b5' }]
      };
    });
  }
}