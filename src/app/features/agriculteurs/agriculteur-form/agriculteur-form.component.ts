// src/app/features/agriculteurs/agriculteur-form/agriculteur-form.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AgriculteurService, Agriculteur, Exploitation } from '../../../core/services/agriculteur.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agriculteur-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agriculteur-form.component.html'
})
export class AgriculteurFormComponent {

  loading = false;
  error = '';

  agriculteur: Agriculteur = {
    nom: '',
    email: '',
    telephone: '',
    role: '',
    dateInscription: new Date().toISOString(),
    exploitations: []
  };

  constructor(
    private service: AgriculteurService,
    private router: Router
  ) { }

  addExploitation(): void {
    this.agriculteur.exploitations!.push({
      nom: '',
      surface: 0
    });
  }

  removeExploitation(index: number): void {
    this.agriculteur.exploitations!.splice(index, 1);
  }

  save(): void {
    this.loading = true;
    this.error = '';

    // ✅ PAYLOAD CORRECT POUR SPRING BOOT
    const payload: Agriculteur = {
      nom: this.agriculteur.nom,
      email: this.agriculteur.email,
      telephone: this.agriculteur.telephone,
      role: this.agriculteur.role,
      dateInscription: this.agriculteur.dateInscription,
      exploitations: this.agriculteur.exploitations?.map((e: Exploitation) => ({
        nom: e.nom,
        surface: e.surface
      }))
    };

    console.log('PAYLOAD ENVOYÉ 👉', payload);

    this.service.create(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/agriculteurs']);
      },
      error: (err: any) => {
        console.error(err);
        this.loading = false;
        this.error = 'Erreur lors de l’enregistrement';
      }
    });
  }
}
