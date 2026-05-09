export interface Velo {
  id: string;
  marque: string;
  couleur: string;
  etat: 0 | 1 | 2; // 0 = Disponible | 1 = En location | 2 = En maintenance
}