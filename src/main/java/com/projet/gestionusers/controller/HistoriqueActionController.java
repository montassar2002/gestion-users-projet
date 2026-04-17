package com.projet.gestionusers.controller;

import com.projet.gestionusers.entity.HistoriqueAction;
import com.projet.gestionusers.service.HistoriqueActionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/historique")
@RequiredArgsConstructor
public class HistoriqueActionController {

    private final HistoriqueActionService historiqueActionService;

    @GetMapping
    ResponseEntity<List<HistoriqueAction>> findAll() {
        return ResponseEntity.ok(historiqueActionService.findAll());
    }
}