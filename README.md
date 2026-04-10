Il faut verifier que il n'ya pas de conflites de ports dans vos conteneurs 

# Guide de Test Detaille - Back-Office Frontend
Ce guide permet de verifier rapidement que le front Back-Office fonctionne avec le backend existant.

## 1) Preparation

## 1.1 Backend

Dans le dossier `erp-backend`:

1. Copier `.env.example` en `.env`
2. Configurer `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT`, `TAX_RATE`
3. Installer et preparer la base:
   - `npm install`
   - `npm run prisma:generate`
   - `npm run prisma:migrate`
   - `npm run prisma:seed`
4. Lancer l'API:
   - `npm run start:dev`

Verification:

- API: `http://localhost:3000/health` doit repondre
- Swagger: `http://localhost:3000/docs`

## 1.2 Frontend

Dans le dossier `backoffice-frontend`:

1. Copier `.env.example` en `.env`
2. Verifier:
   - `VITE_API_BASE_URL=http://localhost:3000`
3. Installer puis lancer:
   - `npm install`
   - `npm run dev`

Le front sera disponible sur l'URL Vite affichee (souvent `http://localhost:5173`).

## 2) Comptes de test

Utiliser les comptes seedes:

- Admin: `admin@restaurant.local` / `Admin123!`
- Manager: `manager@restaurant.local` / `Manager123!`
- Employee: `employee@restaurant.local` / `Employee123!`

## 3) Scenarios de test fonctionnel

## 3.1 Connexion / session

1. Ouvrir `/login`
2. Se connecter avec `admin@restaurant.local`
3. Verifier:
   - redirection vers `/dashboard`
   - role et email affiches dans le topbar
4. Cliquer `Se deconnecter`
5. Verifier retour vers `/login`

## 3.2 Dashboard

1. Aller sur `/dashboard`
2. Verifier affichage des KPI:
   - Chiffre d'affaires
   - Nombre de commandes
   - Estimation profit
   - Alertes stock
3. Ouvrir l'onglet Reseau (DevTools):
   - requete `GET /dashboard/overview`
   - statut `200`

## 3.3 Commandes (via transactions)

1. Aller sur `/orders`
2. Verifier affichage du tableau transactions
3. Filtrer par statut commande (select)
4. Verifier colonnes:
   - Commande
   - Statut commande
   - Total commande
   - Paiement
   - Montant paye
   - Reference
5. Verifier pagination

Important:

- Cette page s'appuie sur `GET /payments` car le backend ne fournit pas de `GET /orders` global.
- Avec role `EMPLOYEE`, un message d'information s'affiche (acces limite par RBAC backend).

## 3.4 Reservations

1. Aller sur `/reservations`
2. Verifier chargement liste (`GET /reservations?page=...&limit=...`)
3. Tester:
   - filtre statut
   - recherche locale par ID
   - pagination
4. Verifier qu'aucun parametre invalide n'est envoye (backend valide strictement les query params).

## 3.5 Inventaire

1. Aller sur `/inventory`
2. Verifier chargement liste (`GET /inventory?page=...&limit=...`)
3. Tester:
   - recherche locale par nom ingredient
   - pagination
4. Verifier le badge logique "Stock bas" selon:
   - `inventory.currentStock <= minStockLevel`

## 3.6 Tables

1. Aller sur `/tables`
2. Verifier affichage cartes:
   - code table
   - statut
   - nombre de places
   - serveur assigne
3. Tester:
   - filtre statut
   - recherche par code

## 4) Verification UX / rendu

Checklist visuelle:

- Sidebar lisible, active state claire
- Topbar propre (role + email + bouton logout)
- Espacements reguliers, cartes KPI harmonisees
- Tableaux lisibles (entetes, lignes, pagination)
- Messages loading/error visibles
- Cards tables avec badges de statut

## 5) Tests role-based (important)

Refaire les tests avec:

- `manager@restaurant.local`: doit acceder aux vues Back-Office principales
- `employee@restaurant.local`: acces reduit sur certaines routes backend (ex: liste globale paiements)

Attendu:

- Le front affiche proprement les erreurs d'autorisation (`FORBIDDEN`) sans casser l'interface.

## 6) Cas d'erreurs a verifier

1. Backend arrete:
   - le front doit afficher des erreurs reseau sur les pages API
2. Mauvais mot de passe:
   - login refuse avec message d'erreur
3. Token invalide/expire:
   - erreurs API visibles, puis reconnexion manuelle
4. URL API incorrecte dans `.env`:
   - erreurs reseau detectables immediatement

## 7) Validation technique finale

Dans `backoffice-frontend`:

- `npm run build` doit passer sans erreur

Optionnel:

- relancer `npm run dev` et tester une navigation complete:
  `dashboard -> orders -> reservations -> inventory -> tables`.
