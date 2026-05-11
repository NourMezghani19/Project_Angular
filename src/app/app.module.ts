import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';

import { NgChartsModule } from 'ng2-charts';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { NavbarComponent } from './navbar/navbar.component';
import { VeloListComponent } from './velo-list/velo-list.component';
import { VeloFormComponent } from './velo-form/velo-form.component';
import { AdherentListComponent } from './adherent-list/adherent-list.component';
import { AdherentFormComponent } from './adherent-form/adherent-form.component';
import { CatalogueComponent } from './catalogue/catalogue.component';
import { MesLocationsComponent } from './mes-locations/mes-locations.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ReservationModalComponent } from './reservation-modal/reservation-modal.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NavbarComponent,
    VeloListComponent,
    VeloFormComponent,
    AdherentListComponent,
    AdherentFormComponent,
    CatalogueComponent,
    MesLocationsComponent,
    DashboardComponent,
    ConfirmDialogComponent,
    ReservationModalComponent
  ],
  imports: [
    AngularFireAuthModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    AppRoutingModule,
    MatToolbarModule, MatButtonModule, MatCardModule, MatTableModule,
    MatPaginatorModule, MatSortModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule,
    MatIconModule, MatSnackBarModule, MatChipsModule,MatButtonToggleModule,
    NgChartsModule,MatProgressSpinnerModule
  ],
  bootstrap: [AppComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
})
export class AppModule {}