import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Salle } from '../models/salle.model';

@Injectable({
  providedIn: 'root'
})
export class SalleService {

  private apiUrl = `${environment.apiUrl}/salles`;

  constructor(private http: HttpClient) {}

  getSalles(filters?: { etageId?: number; taille?: string; capacite?: number }): Observable<Salle[]> {
    let params: any = {};
    if (filters?.etageId) params['etageId'] = filters.etageId;
    if (filters?.taille) params['taille'] = filters.taille;
    if (filters?.capacite) params['capacite'] = filters.capacite;
    return this.http.get<Salle[]>(this.apiUrl, { params });
  }

  getSalleById(id: number): Observable<Salle> {
    return this.http.get<Salle>(`${this.apiUrl}/${id}`);
  }
}