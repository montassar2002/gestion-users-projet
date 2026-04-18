import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { RoleService } from '../../services/role.service';
import { PermissionService } from '../../services/permission.service';
import { Role } from '../../models/role.model';
import { Permission } from '../../models/permission.model';

@Component({
    selector: 'app-roles',
    imports: [CommonModule, FormsModule, Navbar],
    templateUrl: './roles.html',
    styleUrl: './roles.css'
})
export class Roles implements OnInit {

    roles: Role[] = [];
    permissions: Permission[] = [];
    selectedRole: Role = this.emptyRole();
    showModal: boolean = false;
    isEditing: boolean = false;
    successMessage: string = '';
    errorMessage: string = '';

    constructor(
        private roleService: RoleService,
        private permissionService: PermissionService
    ) {}

    ngOnInit(): void {
        this.loadRoles();
        this.loadPermissions();
    }

    emptyRole(): Role {
        return {
            nom: '',
            description: '',
            permissionIds: []
        };
    }

    loadRoles(): void {
        this.roleService.findAll().subscribe(
            roles => this.roles = roles
        );
    }

    loadPermissions(): void {
        this.permissionService.findAll().subscribe(
            permissions => this.permissions = permissions
        );
    }

    openAddModal(): void {
        this.selectedRole = this.emptyRole();
        this.isEditing = false;
        this.showModal = true;
        this.errorMessage = '';
    }

    openEditModal(role: Role): void {
        this.selectedRole = {
            ...role,
            permissionIds: role.permissions?.map(p => p.id!) || []
        };
        this.isEditing = true;
        this.showModal = true;
        this.errorMessage = '';
    }

    closeModal(): void {
        this.showModal = false;
    }

    isPermissionSelected(id: number): boolean {
        return this.selectedRole.permissionIds?.includes(id) || false;
    }

    togglePermission(id: number): void {
        if (!this.selectedRole.permissionIds) {
            this.selectedRole.permissionIds = [];
        }
        const index = this.selectedRole.permissionIds.indexOf(id);
        if (index === -1) {
            this.selectedRole.permissionIds.push(id);
        } else {
            this.selectedRole.permissionIds.splice(index, 1);
        }
    }

    saveRole(): void {
        if (this.isEditing && this.selectedRole.id) {
            this.roleService.update(
                this.selectedRole.id, this.selectedRole
            ).subscribe({
                next: () => {
                    this.loadRoles();
                    this.closeModal();
                    this.successMessage = 'Role modifie !';
                    setTimeout(() => this.successMessage = '', 3000);
                },
                error: () => this.errorMessage = 'Erreur lors de la modification'
            });
        } else {
            this.roleService.create(this.selectedRole).subscribe({
                next: () => {
                    this.loadRoles();
                    this.closeModal();
                    this.successMessage = 'Role cree !';
                    setTimeout(() => this.successMessage = '', 3000);
                },
                error: () => this.errorMessage = 'Erreur lors de la creation'
            });
        }
    }

    deleteRole(id: number): void {
        if (confirm('Confirmer la suppression ?')) {
            this.roleService.delete(id).subscribe({
                next: () => {
                    this.loadRoles();
                    this.successMessage = 'Role supprime !';
                    setTimeout(() => this.successMessage = '', 3000);
                }
            });
        }
    }
}