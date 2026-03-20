import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EtagesPanelComponent } from '../../shared/components/etages-panel/etages-panel.component';
import { SallesPanelComponent } from '../../shared/components/salles-panel/salles-panel.component';
import { CalendarPanelComponent } from '../../shared/components/calendar-panel/calendar-panel.component';
import { Etage } from '../../core/models/etage.model';
import { Salle } from '../../core/models/salle.model';
import { AuthService } from '../../core/services/auth.service';
import {
  LucideAngularModule,
  Building2, BarChart2, LogOut,
  Layers, DoorOpen, DoorClosed,
  CalendarDays, CalendarX2,
  ArrowLeft, Clock, MapPin
} from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    EtagesPanelComponent,
    SallesPanelComponent,
    CalendarPanelComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  readonly Building2 = Building2;
  readonly BarChart2 = BarChart2;
  readonly LogOut = LogOut;
  readonly Layers = Layers;
  readonly DoorOpen = DoorOpen;
  readonly DoorClosed = DoorClosed;
  readonly CalendarDays = CalendarDays;
  readonly CalendarX2 = CalendarX2;
  readonly ArrowLeft = ArrowLeft;
  readonly Clock = Clock;
  readonly MapPin = MapPin;

  selectedEtage: Etage | null = null;
  selectedSalle: Salle | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  onEtageSelected(etage: Etage): void {
    this.selectedEtage = etage;
    this.selectedSalle = null;
  }

  onSalleSelected(salle: Salle): void {
    this.selectedSalle = salle;
  }

  goToStats(): void {
    this.router.navigate(['/stats']);
  }

  logout(): void {
    this.authService.logout();
  }
}
