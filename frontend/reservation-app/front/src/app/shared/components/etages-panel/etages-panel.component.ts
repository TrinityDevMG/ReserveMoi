import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EtageService } from '../../../core/services/etage.service';
import { Etage } from '../../../core/models/etage.model';
import {
  LucideAngularModule,
  Home, Building2, Sunset,
  ChevronRight
} from 'lucide-angular';

@Component({
  selector: 'app-etages-panel',
  standalone: true,
  imports: [
    CommonModule,
    NgClass,
    MatProgressSpinnerModule,
    LucideAngularModule,
  ],
  templateUrl: './etages-panel.component.html',
  styleUrl: './etages-panel.component.css'
})
export class EtagesPanelComponent implements OnInit {

  @Output() etageSelected = new EventEmitter<Etage>();

  // Icônes Lucide
  readonly ChevronRight = ChevronRight;

  etages: Etage[] = [];
  selectedEtageId: number | null = null;
  isLoading = true;

  constructor(private etageService: EtageService) {}

  ngOnInit(): void {
    this.etageService.getEtages().subscribe({
      next: (etages) => {
        this.etages = etages;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  selectEtage(etage: Etage): void {
    this.selectedEtageId = etage.id;
    this.etageSelected.emit(etage);
  }

  // Retourne l'icône Lucide selon le nom de l'étage
  getEtageIconLucide(nom: string): any {
    if (nom === 'RDC') return Home;
    if (nom?.toLowerCase().includes('rooftop')) return Sunset;
    return Building2;
  }
}
