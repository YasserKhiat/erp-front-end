# Back-Office Frontend

Application front-end Back-Office (admin et equipes internes) pour consommer l'API `erp-backend` de maniere decouplee.

## Prerequis

- Node.js 20+
- API backend active (par defaut: `http://localhost:3000`)

## Installation

```bash
npm install
```

## Configuration

Copier `.env.example` en `.env` puis ajuster:

```bash
VITE_API_BASE_URL=http://localhost:3000
```

## Lancer en local

```bash
npm run dev
```

## Build production

```bash
npm run build
```

## Modules inclus (MVP)

- Authentification (`/auth/login`)
- Dashboard
- Commandes
- Reservations
- Inventaire

## Architecture rapide

- `src/modules`: ecrans metier
- `src/shared/api`: client HTTP + contrats de reponse
- `src/shared/ui`: composants transverses (DataTable, FilterBar, KpiCard)
- `src/app/layouts`: shell Back-Office
- `src/app/routes`: protections de routes

## Test des fonctionnalites

Voir `TESTING_GUIDE.md` pour les etapes detaillees de verification.
