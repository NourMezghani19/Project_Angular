export interface Adherent {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  tel: string;
  adresse: string;
  nbVeloEncours: number;
  motDePasse?: string;
  role: string;        

}