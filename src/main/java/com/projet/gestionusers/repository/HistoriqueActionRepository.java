package com.projet.gestionusers.repository;

import com.projet.gestionusers.entity.HistoriqueAction;
import com.projet.gestionusers.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HistoriqueActionRepository extends JpaRepository<HistoriqueAction, Long> {
    
    List<HistoriqueAction> findByUtilisateur(User utilisateur);
    List<HistoriqueAction> findByAction(String action);
}