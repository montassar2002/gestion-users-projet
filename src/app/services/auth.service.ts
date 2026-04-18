import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/auth.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private apiUrl = 'http://localhost:8081/api/auth';

    constructor(private http: HttpClient) {}

    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request);
    }

    saveToken(token: string): void {
        localStorage.setItem('token', token);
    }

    saveUser(user: LoginResponse): void {
        localStorage.setItem('user', JSON.stringify(user));
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    getUser(): LoginResponse | null {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }

    isLoggedIn(): boolean {
        return this.getToken() !== null;
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
}