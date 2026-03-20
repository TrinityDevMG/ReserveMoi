import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Reservation, CreateReservationDto } from '../models/reservation.model';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private apiUrl = `${environment.apiUrl}/reservations`;

  constructor(private http: HttpClient) {}

  getReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.apiUrl);
  }

  getReservationsBySalle(salleId: number): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/salle/${salleId}`);
  }

  getDisponibilite(salleId: number, date: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/disponibilite/${salleId}/${date}`);
  }

  createReservation(data: CreateReservationDto): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  updateStatut(id: number, statut: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/statut`, { statut });
  }

  annulerReservation(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
