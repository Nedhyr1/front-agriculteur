import { Exploitation } from './exploitation.model';

export interface Agriculteur {
  nom: string;
  email: string;
  telephone?: string;
  role: string;
  dateInscription: string;
  exploitations: Exploitation[];
}
