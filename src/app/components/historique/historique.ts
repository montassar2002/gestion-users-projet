import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../navbar/navbar';
import { HistoriqueService } from '../../services/historique.service';
import { HistoriqueAction } from '../../models/historique.model';

@Component({
    selector: 'app-historique',
    imports: [CommonModule, Navbar],
    templateUrl: './historique.html',
    styleUrl: './historique.css'
})
export class Historique implements OnInit {

    historiques: HistoriqueAction[] = [];

    constructor(private historiqueService: HistoriqueService) {}

    ngOnInit(): void {
        this.historiqueService.findAll().subscribe(
            historiques => this.historiques = historiques
        );
    }
}