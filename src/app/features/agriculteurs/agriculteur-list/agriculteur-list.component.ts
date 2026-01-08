import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AgriculteurService, Agriculteur } from '../../../core/services/agriculteur.service';

@Component({
  selector: 'app-agriculteur-list',
  templateUrl: './agriculteur-list.component.html',
  standalone: true,
  imports: [CommonModule]
})
export class AgriculteurListComponent implements OnInit {
  agriculteurs: Agriculteur[] = [];
  error?: string;

  constructor(private service: AgriculteurService, private router: Router) { }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.getAll().subscribe({
      next: (data: Agriculteur[]) => this.agriculteurs = data,
      error: (err: any) => this.error = 'Erreur lors du chargement'
    });
  }

  goToForm(): void {
    this.router.navigate(['/agriculteurs/new']); // <-- assure-toi que cette route existe
  }
}
