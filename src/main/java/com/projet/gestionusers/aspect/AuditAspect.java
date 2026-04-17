package com.projet.gestionusers.aspect;

import com.projet.gestionusers.entity.User;
import com.projet.gestionusers.repository.UserRepository;
import com.projet.gestionusers.service.HistoriqueActionService;
import lombok.RequiredArgsConstructor;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Aspect
@Component
@RequiredArgsConstructor
public class AuditAspect {

    private final HistoriqueActionService historiqueActionService;
    private final UserRepository userRepository;

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.UserService.create(..))",
        returning = "result"
    )
    public void auditCreateUser(JoinPoint joinPoint, Object result) {
        logAction("CREATE_USER");
    }

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.UserService.update(..))",
        returning = "result"
    )
    public void auditUpdateUser(JoinPoint joinPoint, Object result) {
        logAction("UPDATE_USER");
    }

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.UserService.delete(..))"
    )
    public void auditDeleteUser(JoinPoint joinPoint) {
        logAction("DELETE_USER");
    }

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.RoleService.create(..))",
        returning = "result"
    )
    public void auditCreateRole(JoinPoint joinPoint, Object result) {
        logAction("CREATE_ROLE");
    }

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.RoleService.update(..))",
        returning = "result"
    )
    public void auditUpdateRole(JoinPoint joinPoint, Object result) {
        logAction("UPDATE_ROLE");
    }

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.RoleService.delete(..))"
    )
    public void auditDeleteRole(JoinPoint joinPoint) {
        logAction("DELETE_ROLE");
    }

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.PermissionService.create(..))",
        returning = "result"
    )
    public void auditCreatePermission(JoinPoint joinPoint, Object result) {
        logAction("CREATE_PERMISSION");
    }

    @AfterReturning(
        pointcut = "execution(* com.projet.gestionusers.service.PermissionService.delete(..))"
    )
    public void auditDeletePermission(JoinPoint joinPoint) {
        logAction("DELETE_PERMISSION");
    }

    private void logAction(String action) {
        try {
            Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

            if (authentication != null && authentication.isAuthenticated()
                    && !authentication.getName().equals("anonymousUser")) {

                String email = authentication.getName();
                User user = userRepository.findByEmail(email).orElse(null);

                if (user != null) {
                    historiqueActionService.logAction(user, action);
                }
            }
        } catch (Exception e) {
            System.out.println("Audit error: " + e.getMessage());
        }
    }
}