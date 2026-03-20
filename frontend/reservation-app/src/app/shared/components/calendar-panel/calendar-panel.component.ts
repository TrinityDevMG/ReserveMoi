import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { ReservationService } from '../../../core/services/reservation.service';
import { ReservationFormComponent } from '../reservation-form/reservation-form.component';
import { Salle } from '../../../core/models/salle.model';
import {
  LucideAngularModule,
  CalendarDays, CheckCircle2, X,
  Trash2, AlertTriangle
} from 'lucide-angular';

interface Creneau {
  heure: string;
  heureDebut: string;
  heureFin: string;
  libre: boolean;
  clientNom: string | null;
  clientTel: string | null;
  reservationId: number | null;
  selected: boolean;
}

interface JourCalendrier {
  date: Date;
  dateStr: string;
  jourmois: number;
  estMoisCourant: boolean;
  estAujourdhui: boolean;
  estPasse: boolean;
  statut: 'libre' | 'partiel' | 'complet' | 'inconnu';
}

@Component({
  selector: 'app-calendar-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    LucideAngularModule,
  ],
  templateUrl: './calendar-panel.component.html',
  styleUrl: './calendar-panel.component.css'
})
export class CalendarPanelComponent implements OnInit, OnChanges {

  // ── Icônes Lucide ──
  readonly CalendarDays = CalendarDays;
  readonly CheckCircle2 = CheckCircle2;
  readonly X = X;
  readonly Trash2 = Trash2;
  readonly AlertTriangle = AlertTriangle;

  @Input() salle!: Salle;

  // Calendrier
  aujourdhui = new Date();
  moisCourant: Date = new Date();
  jours: JourCalendrier[] = [];
  joursNoms = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  isLoadingMois = false;

  // Créneaux
  selectedDate: JourCalendrier | null = null;
  creneaux: Creneau[] = [];
  isLoadingCreneaux = false;
  creneauxSelectionnes: Creneau[] = [];

  // Annulation
  showConfirmDialog = false;
  creneauAnnuler: Creneau | null = null;
  cancellingId: number | null = null;

  // Toast unifié (succès + erreur)
  showToast = false;
  toastType: 'success' | 'error' = 'success';
  toastMessage = '';
  private toastTimeout: any;

  constructor(
    private reservationService: ReservationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.genererCalendrier();
    this.chargerDisponibilitesMois();
  }

  ngOnChanges(): void {
    this.selectedDate = null;
    this.creneaux = [];
    this.creneauxSelectionnes = [];
    this.genererCalendrier();
    this.chargerDisponibilitesMois();
  }

  // ===== PROPRIÉTÉS CALCULÉES =====

  get creneauxLibresCount(): number {
    return this.creneaux.filter(c => c.libre).length;
  }

  get heureDebutSelection(): string {
    if (this.creneauxSelectionnes.length === 0) return '';
    return this.creneauxSelectionnes[0].heure;
  }

  get heureFinSelection(): string {
    if (this.creneauxSelectionnes.length === 0) return '';
    const last = this.creneauxSelectionnes[this.creneauxSelectionnes.length - 1];
    const index = this.creneaux.indexOf(last);
    return this.creneaux[index + 1]?.heure || '21:00';
  }

  get dureeSelection(): number {
    return this.creneauxSelectionnes.length;
  }

  get totalTarifSelection(): number {
    return this.dureeSelection * this.salle.tarif;
  }

  getHeureFin(index: number): string {
    return this.creneaux[index + 1]?.heure || '21:00';
  }

  // ===== CALENDRIER =====

  genererCalendrier(): void {
    this.jours = [];
    const annee = this.moisCourant.getFullYear();
    const mois = this.moisCourant.getMonth();
    const premierJour = new Date(annee, mois, 1);
    const dernierJour = new Date(annee, mois + 1, 0);

    let debutSemaine = premierJour.getDay() - 1;
    if (debutSemaine < 0) debutSemaine = 6;

    for (let i = debutSemaine - 1; i >= 0; i--) {
      const date = new Date(annee, mois, -i);
      this.jours.push(this.creerJour(date, false));
    }
    for (let d = 1; d <= dernierJour.getDate(); d++) {
      const date = new Date(annee, mois, d);
      this.jours.push(this.creerJour(date, true));
    }
    while (this.jours.length < 42) {
      const date = new Date(annee, mois + 1, this.jours.length - dernierJour.getDate() - debutSemaine + 1);
      this.jours.push(this.creerJour(date, false));
    }
  }

  creerJour(date: Date, estMoisCourant: boolean): JourCalendrier {
    const dateStr = this.toDateStr(date);
    const aujourdhuiStr = this.toDateStr(this.aujourdhui);
    return {
      date, dateStr,
      jourmois: date.getDate(),
      estMoisCourant,
      estAujourdhui: dateStr === aujourdhuiStr,
      estPasse: dateStr < aujourdhuiStr,
      statut: 'inconnu'
    };
  }

  chargerDisponibilitesMois(): void {
    if (!this.salle) return;
    this.isLoadingMois = true;

    const joursACharger = this.jours.filter(j => j.estMoisCourant && !j.estPasse && !j.estAujourdhui);
    const todayJour = this.jours.find(j => j.estAujourdhui);
    if (todayJour) joursACharger.push(todayJour);

    if (joursACharger.length === 0) { this.isLoadingMois = false; return; }

    let compteur = 0;
    joursACharger.forEach(jour => {
      this.reservationService.getDisponibilite(this.salle.id, jour.dateStr).subscribe({
        next: (data: any) => {
          const total = data.creneaux.length;
          const occupes = data.creneaux.filter((c: any) => !c.libre).length;
          let statut: 'libre' | 'partiel' | 'complet' = 'libre';
          if (occupes === total) statut = 'complet';
          else if (occupes > 0) statut = 'partiel';
          const jourDansCalendrier = this.jours.find(j => j.dateStr === jour.dateStr);
          if (jourDansCalendrier) jourDansCalendrier.statut = statut;
          if (++compteur === joursACharger.length) this.isLoadingMois = false;
        },
        error: () => { if (++compteur === joursACharger.length) this.isLoadingMois = false; }
      });
    });
  }

  // ===== NAVIGATION =====

  moisPrecedent(): void {
    this.moisCourant = new Date(this.moisCourant.getFullYear(), this.moisCourant.getMonth() - 1, 1);
    this.resetSelection();
    this.genererCalendrier();
    this.chargerDisponibilitesMois();
  }

  moisSuivant(): void {
    this.moisCourant = new Date(this.moisCourant.getFullYear(), this.moisCourant.getMonth() + 1, 1);
    this.resetSelection();
    this.genererCalendrier();
    this.chargerDisponibilitesMois();
  }

  resetSelection(): void {
    this.selectedDate = null;
    this.creneaux = [];
    this.creneauxSelectionnes = [];
  }

  // ===== CRÉNEAUX =====

  onDateClick(jour: JourCalendrier): void {
    if (!jour.estMoisCourant || jour.estPasse) return;
    this.selectedDate = jour;
    this.creneauxSelectionnes = [];
    this.chargerCreneaux(jour.dateStr);
  }

  chargerCreneaux(dateStr: string): void {
    this.isLoadingCreneaux = true;
    this.creneaux = [];
    this.reservationService.getDisponibilite(this.salle.id, dateStr).subscribe({
      next: (data: any) => {
        this.creneaux = data.creneaux.map((c: any) => ({ ...c, selected: false }));
        this.isLoadingCreneaux = false;
      },
      error: () => { this.isLoadingCreneaux = false; }
    });
  }

  toggleCreneau(creneau: Creneau): void {
    if (!creneau.libre) return;
    const index = this.creneaux.indexOf(creneau);
    if (creneau.selected) {
      for (let i = index; i < this.creneaux.length; i++) {
        this.creneaux[i].selected = false;
      }
    } else {
      if (this.creneauxSelectionnes.length === 0) {
        creneau.selected = true;
      } else {
        const dernierIndex = this.creneaux.indexOf(this.creneauxSelectionnes[this.creneauxSelectionnes.length - 1]);
        if (index === dernierIndex + 1) {
          creneau.selected = true;
        } else {
          this.creneaux.forEach(c => c.selected = false);
          creneau.selected = true;
        }
      }
    }
    this.creneauxSelectionnes = this.creneaux.filter(c => c.selected);
  }

  // ===== RÉSERVATION =====

  ouvrirFormulaire(): void {
    if (this.creneauxSelectionnes.length === 0) return;
    const premier = this.creneauxSelectionnes[0];
    const dernier = this.creneauxSelectionnes[this.creneauxSelectionnes.length - 1];
    const dernierIndex = this.creneaux.indexOf(dernier);
    const heureFin = this.creneaux[dernierIndex + 1]?.heureDebut || dernier.heureFin;

    const dialogRef = this.dialog.open(ReservationFormComponent, {
      width: '580px',
      panelClass: 'modern-dialog',
      data: { salle: this.salle, dateDebut: premier.heureDebut, dateFin: heureFin }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.creneauxSelectionnes = [];
        this.chargerCreneaux(this.selectedDate!.dateStr);
        this.chargerDisponibilitesMois();
        this.afficherToast('success', 'Réservation confirmée !');
      }
    });
  }

  // ===== ANNULATION =====

  confirmerAnnulation(creneau: Creneau): void {
    this.creneauAnnuler = creneau;
    this.showConfirmDialog = true;
  }

  annulerDialog(): void {
    this.showConfirmDialog = false;
    this.creneauAnnuler = null;
  }

  executerAnnulation(): void {
    if (!this.creneauAnnuler?.reservationId) return;
    const id = this.creneauAnnuler.reservationId;
    this.showConfirmDialog = false;
    this.cancellingId = id;

    this.reservationService.annulerReservation(id).subscribe({
      next: () => {
        this.cancellingId = null;
        this.creneauAnnuler = null;
        this.chargerCreneaux(this.selectedDate!.dateStr);
        this.chargerDisponibilitesMois();
        this.afficherToast('success', 'Réservation annulée !');
      },
      error: () => {
        this.cancellingId = null;
        this.creneauAnnuler = null;
        this.afficherToast('error', 'Erreur lors de l\'annulation');
      }
    });
  }

  // ===== TOAST =====

  afficherToast(type: 'success' | 'error', message: string): void {
    clearTimeout(this.toastTimeout);
    this.toastType = type;
    this.toastMessage = message;
    this.showToast = true;
    this.toastTimeout = setTimeout(() => {
      this.showToast = false;
    }, 5000);
  }

  // ===== UTILITAIRES =====

  toDateStr(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  getNomMois(): string {
    return this.moisCourant.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  }

  getJourLabel(): string {
    if (!this.selectedDate) return '';
    return this.selectedDate.date.toLocaleDateString('fr-FR', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
  }

  formatTarif(tarif: number): string {
    return new Intl.NumberFormat('fr-MG').format(tarif) + ' Ar';
  }
}
