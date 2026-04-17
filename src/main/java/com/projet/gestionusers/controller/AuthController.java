package com.projet.gestionusers.controller;

import com.projet.gestionusers.dto.LoginRequest;
import com.projet.gestionusers.dto.LoginResponse;
import com.projet.gestionusers.entity.User;
import com.projet.gestionusers.security.JwtUtils;
import com.projet.gestionusers.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final UserService userService;

    @PostMapping("/login")
    ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getEmail(),
                request.getMotDePasse()
            )
        );

        String token = jwtUtils.generateToken(request.getEmail());
        User user = userService.findByEmail(request.getEmail());

        return ResponseEntity.ok(new LoginResponse(
            token,
            user.getEmail(),
            user.getNom(),
            user.getRole() != null ? user.getRole().getNom() : "USER"
        ));
    }
}