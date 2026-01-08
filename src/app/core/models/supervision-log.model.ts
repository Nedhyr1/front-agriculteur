export interface SupervisionLog {
    id?: number;
    eventType: string;
    message: string;
    critical: boolean;
    processed: boolean;
    timestamp: Date;
}
