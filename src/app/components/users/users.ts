import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { UserService } from '../../services/user.service';
import { RoleService } from '../../services/role.service';
import { User } from '../../models/user.model';
import { Role } from '../../models/role.model';

@Component({
    selector: 'app-users',
    imports: [CommonModule, FormsModule, Navbar],
    templateUrl: './users.html',
    styleUrl: './users.css'
})
export class Users implements OnInit {

    users: User[] = [];
    roles: Role[] = [];
    selectedUser: User = this.emptyUser();
    showModal: boolean = false;
    isEditing: boolean = false;
    errorMessage: string = '';
    successMessage: string = '';

    constructor(
        private userService: UserService,
        private roleService: RoleService
    ) {}

    ngOnInit(): void {
        this.loadUsers();
        this.loadRoles();
    }

    emptyUser(): User {
        return {
            nom: '',
            email: '',
            motDePasse: '',
            actif: true,
            roleId: undefined
        };
    }

    loadUsers(): void {
        this.userService.findAll().subscribe(
            users => this.users = users
        );
    }

    loadRoles(): void {
        this.roleService.findAll().subscribe(
            roles => this.roles = roles
        );
    }

    openAddModal(): void {
        this.selectedUser = this.emptyUser();
        this.isEditing = false;
        this.showModal = true;
        this.errorMessage = '';
    }

    openEditModal(user: User): void {
        this.selectedUser = {
            ...user,
            motDePasse: '',
            roleId: user.role?.id
        };
        this.isEditing = true;
        this.showModal = true;
        this.errorMessage = '';
    }

    closeModal(): void {
        this.showModal = false;
    }

    saveUser(): void {
        if (this.isEditing && this.selectedUser.id) {
            this.userService.update(
                this.selectedUser.id, this.selectedUser
            ).subscribe({
                next: () => {
                    this.loadUsers();
                    this.closeModal();
                    this.successMessage = 'Utilisateur modifie !';
                    setTimeout(() => this.successMessage = '', 3000);
                },
                error: () => this.errorMessage = 'Erreur lors de la modification'
            });
        } else {
            this.userService.create(this.selectedUser).subscribe({
                next: () => {
                    this.loadUsers();
                    this.closeModal();
                    this.successMessage = 'Utilisateur cree !';
                    setTimeout(() => this.successMessage = '', 3000);
                },
                error: () => this.errorMessage = 'Erreur lors de la creation'
            });
        }
    }

    deleteUser(id: number): void {
        if (confirm('Confirmer la suppression ?')) {
            this.userService.delete(id).subscribe({
                next: () => {
                    this.loadUsers();
                    this.successMessage = 'Utilisateur supprime !';
                    setTimeout(() => this.successMessage = '', 3000);
                }
            });
        }
    }
}