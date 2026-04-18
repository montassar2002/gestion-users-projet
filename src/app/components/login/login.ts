import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';

@Component({
    selector: 'app-login',
    imports: [FormsModule, CommonModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class Login {

    loginData: LoginRequest = {
        email: '',
        motDePasse: ''
    };

    errorMessage: string = '';
    loading: boolean = false;

    constructor(
        private authService: AuthService,
        private router: Router
    ) {}

    onSubmit(): void {
        this.loading = true;
        this.errorMessage = '';

        this.authService.login(this.loginData).subscribe({
            next: (response) => {
                this.authService.saveToken(response.token);
                this.authService.saveUser(response);
                this.router.navigate(['/dashboard']);
                this.loading = false;
            },
            error: (err) => {
                this.errorMessage = 'Email ou mot de passe incorrect !';
                this.loading = false;
            }
        });
    }
}