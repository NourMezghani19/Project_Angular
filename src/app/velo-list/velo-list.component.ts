import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { VeloService } from '../../Services/velo.service';
import { AuthService } from '../../Services/auth.service';
import { VeloFormComponent } from '../velo-form/velo-form.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Velo } from 'src/Models/Velo';

@Component({
  selector: 'app-velo-list',
  templateUrl: './velo-list.component.html'
})
export class VeloListComponent implements OnInit {
  velos: Velo[] = [];
  colonnes = ['id', 'marque', 'couleur', 'etat', 'actions'];

  constructor(
    private veloService: VeloService,
    private auth: AuthService,
    private dialog: MatDialog,
    private snack: MatSnackBar,
    private router: Router
  ) {}

  async ngOnInit() {
    // Protection : accès admin uniquement
    const connecte = await this.auth.isLoggedIn();
    if (!connecte) {
      this.router.navigate(['/login']);
      return;
    }
    this.chargerVelos();
  }

  chargerVelos() {
    this.veloService.getAll().subscribe(data => this.velos = data);
  }

  getEtatLabel(etat: number): string {
    return etat === 0 ? 'Disponible' : etat === 1 ? 'En location' : 'Maintenance';
  }

  getEtatColor(etat: number): string {
    return etat === 0 ? 'accent' : etat === 1 ? 'primary' : 'warn';
  }

  ouvrirFormulaire(velo?: Velo) {
    const ref = this.dialog.open(VeloFormComponent, {
      width: '420px',
      data: velo || null
    });
    ref.afterClosed().subscribe(resultat => {
      if (resultat) this.chargerVelos();
    });
  }

  supprimer(velo: Velo) {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { message: `Supprimer le vélo ${velo.marque} (${velo.id}) ?` }
    });
    ref.afterClosed().subscribe(confirme => {
      if (confirme) {
        this.veloService.delete(velo.id).subscribe(() => {
          this.snack.open('Vélo supprimé', 'OK', { duration: 2500 });
          this.chargerVelos();
        });
      }
    });
  }
}