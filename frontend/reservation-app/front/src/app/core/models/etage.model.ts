export interface Etage {
  id: number;
  nom: string;
  description?: string;
  salles?: Salle[];
}

import { Salle } from './salle.model';