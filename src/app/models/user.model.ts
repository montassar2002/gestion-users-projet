import { Role } from './role.model';

export interface User {
    id?: number;
    nom: string;
    email: string;
    motDePasse?: string;
    actif: boolean;
    role?: Role;
    roleId?: number;
}