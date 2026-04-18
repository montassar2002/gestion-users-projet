import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HistoriqueAction } from '../models/historique.model';

@Injectable({
    providedIn: 'root'
})
export class HistoriqueService {

    private apiUrl = 'http://localhost:8081/api/historique';

    constructor(private http: HttpClient) {}

    findAll(): Observable<HistoriqueAction[]> {
        return this.http.get<HistoriqueAction[]>(this.apiUrl);
    }
}