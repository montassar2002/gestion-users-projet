package com.projet.gestionusers.service;

import com.projet.gestionusers.dto.RoleDTO;
import com.projet.gestionusers.entity.Permission;
import com.projet.gestionusers.entity.Role;
import com.projet.gestionusers.repository.PermissionRepository;
import com.projet.gestionusers.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class RoleService {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;

    public List<Role> findAll() {
        return roleRepository.findAll();
    }

    public Role findById(Long id) {
        return roleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Role non trouve : " + id));
    }

    public Role create(RoleDTO dto) {
        if (roleRepository.existsByNom(dto.getNom())) {
            throw new RuntimeException("Role deja existant : " + dto.getNom());
        }
        Role role = new Role();
        role.setNom(dto.getNom());
        role.setDescription(dto.getDescription());
        if (dto.getPermissionIds() != null) {
            Set<Permission> permissions = new HashSet<>(
                permissionRepository.findAllById(dto.getPermissionIds())
            );
            role.setPermissions(permissions);
        }
        return roleRepository.save(role);
    }

    public Role update(Long id, RoleDTO dto) {
        Role role = findById(id);
        role.setNom(dto.getNom());
        role.setDescription(dto.getDescription());
        if (dto.getPermissionIds() != null) {
            Set<Permission> permissions = new HashSet<>(
                permissionRepository.findAllById(dto.getPermissionIds())
            );
            role.setPermissions(permissions);
        }
        return roleRepository.save(role);
    }

    public void delete(Long id) {
        roleRepository.deleteById(id);
    }
}