import { Salle } from './salle.model';

export type ResaStatus = 'CONFIRMEE' | 'ANNULEE' | 'BLOQUEE';

export interface Reservation {
  id: number;
  salleId: number;
  salle?: Salle;
  clientNom: string;
  clientEmail: string;
  clientTel: string;
  nbPersonnes: number;
  dateDebut: string;
  dateFin: string;
  statut: ResaStatus;
  notes?: string;
  createdAt?: string;
}

export interface CreateReservationDto {
  salleId: number;
  clientNom: string;
  clientEmail: string;
  clientTel: string;
  nbPersonnes: number;
  dateDebut: string;
  dateFin: string;
  notes?: string;
}