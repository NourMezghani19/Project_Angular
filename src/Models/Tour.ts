import { Velo } from './Velo';
import { Adherent } from './Adherent';

export interface Tour {
  id: number;
  dateEmprunt: Date;
  dateRetour: Date;
  velo: Velo;
  adherent: Adherent;
  veloId?: string;
  adherentId?: number;
}