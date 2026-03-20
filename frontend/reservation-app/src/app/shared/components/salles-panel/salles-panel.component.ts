import { Component, OnInit, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { SalleService } from '../../../core/services/salle.service';
import { Salle } from '../../../core/models/salle.model';
import { Etage } from '../../../core/models/etage.model';
import {
  LucideAngularModule,
  LayoutDashboard, DoorOpen, SearchX,
  Users, Banknote, CheckCircle2, ArrowRight
} from 'lucide-angular';

@Component({
  selector: 'app-salles-panel',
  standalone: true,
  imports: [CommonModule, NgClass, LucideAngularModule],
  templateUrl: './salles-panel.component.html',
  styleUrl: './salles-panel.component.css'
})
export class SallesPanelComponent implements OnInit, OnChanges {

  @Input() etage!: Etage;
  @Output() salleSelected = new EventEmitter<Salle>();

  readonly SearchX = SearchX;
  readonly Users = Users;
  readonly Banknote = Banknote;
  readonly CheckCircle2 = CheckCircle2;
  readonly ArrowRight = ArrowRight;
  readonly LayoutDashboard = LayoutDashboard;
  readonly DoorOpen = DoorOpen;

  filtres: { value: 'tous' | 'petite' | 'grande'; label: string; icon: any }[] = [
    { value: 'tous',   label: 'Tous',   icon: null },
    { value: 'grande', label: 'Grande', icon: LayoutDashboard },
    { value: 'petite', label: 'Petite', icon: DoorOpen },
  ];

  salles: Salle[] = [];
  selectedSalleId: number | null = null;
  isLoading = true;
  filtreTaille: 'tous' | 'petite' | 'grande' = 'tous';

  constructor(private salleService: SalleService) {}

  ngOnInit(): void { this.loadSalles(); }

  ngOnChanges(): void {
    this.selectedSalleId = null;
    this.loadSalles();
  }

  loadSalles(): void {
    this.isLoading = true;
    this.salleService.getSalles({ etageId: this.etage.id }).subscribe({
      next: (salles) => { this.salles = salles; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  selectSalle(salle: Salle): void {
    this.selectedSalleId = salle.id;
    this.salleSelected.emit(salle);
  }

  setFiltre(filtre: 'tous' | 'petite' | 'grande'): void {
    this.filtreTaille = filtre;
  }

  get sallesFiltrees(): Salle[] {
    if (this.filtreTaille === 'tous') return this.salles;
    return this.salles.filter(s => s.taille === this.filtreTaille);
  }

  formatTarif(tarif: number): string {
    return tarif.toLocaleString('fr-MG') + ' Ar/h';
  }


}
