import { User } from './user.model';

export interface HistoriqueAction {
    id?: number;
    utilisateur?: User;
    action: string;
    date?: string;
}