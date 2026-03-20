import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ReservationService } from '../../../core/services/reservation.service';
import { Salle } from '../../../core/models/salle.model';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css'
})
export class ReservationFormComponent {

  form: FormGroup;
  isLoading = false;
  errorMessage = '';

  salle: Salle;
  dateDebut: Date;
  dateFin: Date;

  constructor(
    private fb: FormBuilder,
    private reservationService: ReservationService,
    private dialogRef: MatDialogRef<ReservationFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      salle: Salle;
      dateDebut: string;
      dateFin: string;
    }
  ) {
    this.salle = data.salle;
    this.dateDebut = new Date(data.dateDebut);
    this.dateFin = new Date(data.dateFin);

    this.form = this.fb.group({
      clientNom: ['', [Validators.required, Validators.minLength(3)]],
      clientEmail: ['', [Validators.required, Validators.email]],
      clientTel: ['', [Validators.required, Validators.minLength(10)]],
      nbPersonnes: ['', [
        Validators.required,
        Validators.min(1),
        Validators.max(this.salle.capacite)
      ]],
      notes: ['']
    });
  }

  get dureeHeures(): number {
    return (this.dateFin.getTime() - this.dateDebut.getTime()) / 3600000;
  }

  get totalTarif(): number {
    return this.dureeHeures * this.salle.tarif;
  }

  formatHeure(date: Date): string {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  formatTarif(tarif: number): string {
    return new Intl.NumberFormat('fr-MG').format(tarif) + ' Ar';
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      salleId: this.salle.id,
      ...this.form.value,
      nbPersonnes: parseInt(this.form.value.nbPersonnes),
      dateDebut: this.dateDebut.toISOString(),
      dateFin: this.dateFin.toISOString()
    };

    this.reservationService.createReservation(payload).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Erreur lors de la réservation';
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
