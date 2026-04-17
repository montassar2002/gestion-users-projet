package com.projet.gestionusers.service;

import com.projet.gestionusers.dto.PermissionDTO;
import com.projet.gestionusers.entity.Permission;
import com.projet.gestionusers.repository.PermissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PermissionService {

    private final PermissionRepository permissionRepository;

    public List<Permission> findAll() {
        return permissionRepository.findAll();
    }

    public Permission findById(Long id) {
        return permissionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Permission non trouvee : " + id));
    }

    public Permission create(PermissionDTO dto) {
        if (permissionRepository.existsByNom(dto.getNom())) {
            throw new RuntimeException("Permission deja existante : " + dto.getNom());
        }
        Permission permission = new Permission();
        permission.setNom(dto.getNom());
        permission.setDescription(dto.getDescription());
        return permissionRepository.save(permission);
    }

    public Permission update(Long id, PermissionDTO dto) {
        Permission permission = findById(id);
        permission.setNom(dto.getNom());
        permission.setDescription(dto.getDescription());
        return permissionRepository.save(permission);
    }

    public void delete(Long id) {
        permissionRepository.deleteById(id);
    }
}