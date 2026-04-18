import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-navbar',
    imports: [CommonModule, RouterLink],
    templateUrl: './navbar.html',
    styleUrl: './navbar.css'
})
export class Navbar {

    constructor(
        private authService: AuthService,
        private router: Router
    ) {}

    getUser() {
        return this.authService.getUser();
    }

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}