package com.projet.gestionusers.service;

import com.projet.gestionusers.dto.UserDTO;
import com.projet.gestionusers.entity.Role;
import com.projet.gestionusers.entity.User;
import com.projet.gestionusers.repository.RoleRepository;
import com.projet.gestionusers.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouve : " + id));
    }

    public User create(UserDTO dto) {
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email deja utilise : " + dto.getEmail());
        }
        User user = new User();
        user.setNom(dto.getNom());
        user.setEmail(dto.getEmail());
        user.setMotDePasse(passwordEncoder.encode(dto.getMotDePasse()));
        user.setActif(true);
        if (dto.getRoleId() != null) {
            Role role = roleRepository.findById(dto.getRoleId())
                    .orElseThrow(() -> new RuntimeException("Role non trouve"));
            user.setRole(role);
        }
        return userRepository.save(user);
    }

    public User update(Long id, UserDTO dto) {
        User user = findById(id);
        user.setNom(dto.getNom());
        user.setEmail(dto.getEmail());
        if (dto.getMotDePasse() != null && !dto.getMotDePasse().isEmpty()) {
            user.setMotDePasse(passwordEncoder.encode(dto.getMotDePasse()));
        }
        user.setActif(dto.isActif());
        if (dto.getRoleId() != null) {
            Role role = roleRepository.findById(dto.getRoleId())
                    .orElseThrow(() -> new RuntimeException("Role non trouve"));
            user.setRole(role);
        }
        return userRepository.save(user);
    }

    public void delete(Long id) {
        userRepository.deleteById(id);
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouve : " + email));
    }
}