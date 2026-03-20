import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Etage } from '../models/etage.model';

@Injectable({
  providedIn: 'root'
})
export class EtageService {

  private apiUrl = `${environment.apiUrl}/etages`;

  constructor(private http: HttpClient) {}

  getEtages(): Observable<Etage[]> {
    return this.http.get<Etage[]>(this.apiUrl);
  }
}