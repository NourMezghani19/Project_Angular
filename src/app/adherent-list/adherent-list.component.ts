import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Adherent } from '../../Models/Adherent';
import { AdherentService } from '../../Services/adherent.service';
import { AdherentFormComponent } from '../adherent-form/adherent-form.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-adherent-list',
  templateUrl: './adherent-list.component.html'
})
export class AdherentListComponent implements OnInit {
  adherents: Adherent[] = [];
  colonnes = ['nom', 'email', 'tel', 'nbVeloEncours', 'actions'];

  constructor(
    private adherentService: AdherentService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit() { this.charger(); }

  charger() {
    this.adherentService.getAll().subscribe(data => this.adherents = data);
  }

  ouvrirFormulaire(adherent?: Adherent) {
    const ref = this.dialog.open(AdherentFormComponent, {
      width: '460px',
      data: adherent || null
    });
    ref.afterClosed().subscribe(ok => { if (ok) this.charger(); });
  }

  supprimer(adherent: Adherent) {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { message: `Supprimer ${adherent.prenom} ${adherent.nom} ?` }
    });
    ref.afterClosed().subscribe(confirme => {
      if (confirme) {
        this.adherentService.delete(adherent.id).subscribe(() => {
          this.snack.open('Adhérent supprimé', 'OK', { duration: 2500 });
          this.charger();
        });
      }
    });
  }
}