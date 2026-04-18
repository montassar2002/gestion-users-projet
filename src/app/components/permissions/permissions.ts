import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { PermissionService } from '../../services/permission.service';
import { Permission } from '../../models/permission.model';

@Component({
    selector: 'app-permissions',
    imports: [CommonModule, FormsModule, Navbar],
    templateUrl: './permissions.html',
    styleUrl: './permissions.css'
})
export class Permissions implements OnInit {

    permissions: Permission[] = [];
    selectedPermission: Permission = this.emptyPermission();
    showModal: boolean = false;
    isEditing: boolean = false;
    successMessage: string = '';
    errorMessage: string = '';

    constructor(private permissionService: PermissionService) {}

    ngOnInit(): void {
        this.loadPermissions();
    }

    emptyPermission(): Permission {
        return { nom: '', description: '' };
    }

    loadPermissions(): void {
        this.permissionService.findAll().subscribe(
            permissions => this.permissions = permissions
        );
    }

    openAddModal(): void {
        this.selectedPermission = this.emptyPermission();
        this.isEditing = false;
        this.showModal = true;
        this.errorMessage = '';
    }

    openEditModal(permission: Permission): void {
        this.selectedPermission = { ...permission };
        this.isEditing = true;
        this.showModal = true;
        this.errorMessage = '';
    }

    closeModal(): void {
        this.showModal = false;
    }

    savePermission(): void {
        if (this.isEditing && this.selectedPermission.id) {
            this.permissionService.update(
                this.selectedPermission.id,
                this.selectedPermission
            ).subscribe({
                next: () => {
                    this.loadPermissions();
                    this.closeModal();
                    this.successMessage = 'Permission modifiee !';
                    setTimeout(() => this.successMessage = '', 3000);
                },
                error: () => this.errorMessage = 'Erreur lors de la modification'
            });
        } else {
            this.permissionService.create(this.selectedPermission).subscribe({
                next: () => {
                    this.loadPermissions();
                    this.closeModal();
                    this.successMessage = 'Permission creee !';
                    setTimeout(() => this.successMessage = '', 3000);
                },
                error: () => this.errorMessage = 'Erreur lors de la creation'
            });
        }
    }

    deletePermission(id: number): void {
        if (confirm('Confirmer la suppression ?')) {
            this.permissionService.delete(id).subscribe({
                next: () => {
                    this.loadPermissions();
                    this.successMessage = 'Permission supprimee !';
                    setTimeout(() => this.successMessage = '', 3000);
                }
            });
        }
    }
}