
import { Adherent } from './Adherent';
import { Velo } from './velo';

export interface Tour {
  id: number;
  dateEmprunt: Date;
  dateRetour: Date;
  dateRetourPrevue: Date | null;  // ✅ ajouter
  velo: Velo;
  adherent: Adherent;
  veloId?: string;
  adherentId?: number;
}