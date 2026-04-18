import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../navbar/navbar';
import { UserService } from '../../services/user.service';
import { RoleService } from '../../services/role.service';
import { PermissionService } from '../../services/permission.service';

@Component({
    selector: 'app-dashboard',
    imports: [CommonModule, Navbar],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

    totalUsers: number = 0;
    totalRoles: number = 0;
    totalPermissions: number = 0;

    constructor(
        private userService: UserService,
        private roleService: RoleService,
        private permissionService: PermissionService
    ) {}

    ngOnInit(): void {
        this.userService.findAll().subscribe(
            users => this.totalUsers = users.length
        );
        this.roleService.findAll().subscribe(
            roles => this.totalRoles = roles.length
        );
        this.permissionService.findAll().subscribe(
            permissions => this.totalPermissions = permissions.length
        );
    }
}