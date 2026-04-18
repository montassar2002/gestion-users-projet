import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Permission } from '../models/permission.model';

@Injectable({
    providedIn: 'root'
})
export class PermissionService {

    private apiUrl = 'http://localhost:8081/api/permissions';

    constructor(private http: HttpClient) {}

    findAll(): Observable<Permission[]> {
        return this.http.get<Permission[]>(this.apiUrl);
    }

    findById(id: number): Observable<Permission> {
        return this.http.get<Permission>(`${this.apiUrl}/${id}`);
    }

    create(permission: Permission): Observable<Permission> {
        return this.http.post<Permission>(this.apiUrl, permission);
    }

    update(id: number, permission: Permission): Observable<Permission> {
        return this.http.put<Permission>(`${this.apiUrl}/${id}`, permission);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}