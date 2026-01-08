export interface Equipement {
    id?: number;
    type: string;
    etat?: string;
}

export interface CapteurConnecte {
    id?: number;
    type: string; // TEMPERATURE, HUMIDITE, SOL
    exploitationId: number;
    batterie: number;
    derniereCommunication: string; // ISO string for LocalDateTime
}

export interface PompeConnectee {
    id?: number;
    exploitationId: number;
    modele: string;
    etat: string; // ACTIF, EN_PANNE, EN_MAINTENANCE
    debitMax: number;
    derniereMiseAJour: string; // ISO string for LocalDateTime
}
