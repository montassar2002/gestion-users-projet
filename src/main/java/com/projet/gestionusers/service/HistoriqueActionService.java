package com.projet.gestionusers.service;

import com.projet.gestionusers.entity.HistoriqueAction;
import com.projet.gestionusers.entity.User;
import com.projet.gestionusers.repository.HistoriqueActionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HistoriqueActionService {

    private final HistoriqueActionRepository historiqueActionRepository;

    public List<HistoriqueAction> findAll() {
        return historiqueActionRepository.findAll();
    }

    public List<HistoriqueAction> findByUser(User user) {
        return historiqueActionRepository.findByUtilisateur(user);
    }

    public void logAction(User user, String action) {
        HistoriqueAction historique = new HistoriqueAction();
        historique.setUtilisateur(user);
        historique.setAction(action);
        historique.setDate(LocalDateTime.now());
        historiqueActionRepository.save(historique);
    }
}