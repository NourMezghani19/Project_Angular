import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importation de tes composants selon ton arborescence
import { LoginComponent } from './login/login.component';
import { VeloListComponent } from './velo-list/velo-list.component';
import { VeloFormComponent } from './velo-form/velo-form.component';
import { AdherentListComponent } from './adherent-list/adherent-list.component';
import { AdherentFormComponent } from './adherent-form/adherent-form.component';
import { DashboardPieComponent } from './dashboard-pie/dashboard-pie.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MesLocationsComponent } from './mes-locations/mes-locations.component';
import { CatalogueComponent } from './catalogue/catalogue.component';

const routes: Routes = [
  // Authentification
  { path: 'login', pathMatch: 'full', component: LoginComponent },
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  // Vélos (CRUD & Catalogue)
  { path: 'velo', component: VeloListComponent },

  { path: 'velo/create',       component: VeloFormComponent },
  { path: 'velo/:id/edit',     component: VeloFormComponent },

  // Adhérents (CRUD) 
  { path: 'adherents', component: AdherentListComponent },
  { path: 'adherent/create', component: AdherentFormComponent },
  { path: 'adherent/:id/edit', component: AdherentFormComponent },
  { path: 'dashboard-pie', component: DashboardPieComponent },


  // Dashboard & Personnel
  { path: 'dashboard', component: DashboardComponent },
  { path: 'mes-locations', component: MesLocationsComponent },

  // Wildcard : redirection vers login ou catalogue si route inconnue
  { path: '**', component: CatalogueComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }