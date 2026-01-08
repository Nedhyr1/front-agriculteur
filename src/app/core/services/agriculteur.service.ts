import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Exploitation {
    id?: number;
    nom: string;
    surface?: number;
    description?: string;
}

export interface Agriculteur {
    id?: number;
    nom: string;
    email: string;
    telephone?: string;
    role: string;
    dateInscription: string;
    exploitations?: Exploitation[];
}

@Injectable({
    providedIn: 'root'
})
export class AgriculteurService {

    private apiUrl = 'http://localhost:8888/api/agriculteurs'; // Backend Spring Boot

    constructor(private http: HttpClient) { }

    getAll(): Observable<Agriculteur[]> {
        return this.http.get<Agriculteur[]>(this.apiUrl);
    }

    getById(id: number): Observable<Agriculteur> {
        return this.http.get<Agriculteur>(`${this.apiUrl}/${id}`);
    }

    create(agriculteur: Agriculteur): Observable<Agriculteur> {
        return this.http.post<Agriculteur>(this.apiUrl, agriculteur);
    }

    update(id: number, agriculteur: Agriculteur): Observable<Agriculteur> {
        return this.http.put<Agriculteur>(`${this.apiUrl}/${id}`, agriculteur);
    }

    getExploitations(id: number): Observable<Exploitation[]> {
        return this.http.get<Exploitation[]>(`${this.apiUrl}/${id}/exploitations`);
    }
}
