import { Etage } from './etage.model';

export interface Salle {

  id: number;
  nom: string;
  capacite: number;
  taille: 'petite' | 'grande';
  tarif: number;
  photo?: string;
  etageId: number;
  etage?: Etage;
  
}