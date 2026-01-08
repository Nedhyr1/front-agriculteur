import { Routes } from '@angular/router';
import { AgriculteurListComponent } from './features/agriculteurs/agriculteur-list/agriculteur-list.component';
import { AgriculteurFormComponent } from './features/agriculteurs/agriculteur-form/agriculteur-form.component';

export const routes: Routes = [

  // Page par défaut → liste des agriculteurs
  {
    path: '',
    redirectTo: 'agriculteurs',
    pathMatch: 'full'
  },

  // Liste des agriculteurs
  {
    path: 'agriculteurs',
    component: AgriculteurListComponent
  },

  // Ajouter un agriculteur
  {
    path: 'agriculteurs/nouveau',
    component: AgriculteurFormComponent
  },

  // Modifier un agriculteur (optionnel)
  {
    path: 'agriculteurs/:id/edit',
    component: AgriculteurFormComponent
  },

  // Route inconnue
  {
    path: '**',
    redirectTo: 'agriculteurs'
  }
];
