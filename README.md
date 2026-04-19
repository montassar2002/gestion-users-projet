# Gestion des Utilisateurs et des Roles

## Description
Application web complete de gestion des utilisateurs, roles et permissions
avec systeme d'audit des actions utilisateurs.

## Technologies Utilisees

### Backend
- Java 17
- Spring Boot 4.0.5
- Spring Security + JWT
- Spring Data JPA + Hibernate
- MySQL 8.0
- Swagger/OpenAPI
- Maven

### Frontend
- Angular 21
- Bootstrap 5
- TypeScript

### DevOps
- Docker + Docker Compose
- GitHub

## Fonctionnalites
- Authentification securisee avec JWT
- Gestion des utilisateurs (CRUD)
- Gestion des roles (CRUD)
- Gestion des permissions (CRUD)
- Audit et historique des actions
- Interface responsive avec Bootstrap
- Documentation API avec Swagger

## Installation et Execution

### Prerequis
- Java 17+
- Node.js 18+
- MySQL 8.0
- Docker (optionnel)
- Angular CLI 21

### Lancement Manuel

#### 1. Base de donnees
Creer une base de donnees MySQL :
```sql
CREATE DATABASE gestion_users_db;
```

#### 2. Backend Spring Boot
```bash
cd backend
mvn spring-boot:run
```
API disponible sur : http://localhost:8081

#### 3. Frontend Angular
```bash
npm install
ng serve
```
Application disponible sur : http://localhost:4200

### Lancement avec Docker
```bash
docker-compose up --build
```

## URLs d acces

| Service | URL |
|---------|-----|
| Frontend | http://localhost:4200 |
| Backend API | http://localhost:8081 |
| Swagger UI | http://localhost:8081/swagger-ui.html |

## Compte Admin par defaut

| Champ | Valeur |
|-------|--------|
| Email | admin@gmail.com |
| Mot de passe | 123456 |

## Auteur
Montassar Gharbi