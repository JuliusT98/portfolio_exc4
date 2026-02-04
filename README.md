# Nest.js ORM Mini-App (TypeORM / Data Mapper)

Diese minimale Nest.js-Anwendung nutzt TypeORM im **Data‑Mapper/TypeMapper‑Stil** (über `Repository`), um Businessobjekte als Entitäten zu modellieren und in einer SQLite‑Datenbank zu speichern.

## Features
- Entity-Mapping mit TypeORM (`User`)
- Repository-basierter Zugriff (`UsersService`)
- REST-Endpunkte: `POST /users`, `GET /users`
- Minimal-UI unter `GET /`

## Struktur
- `src/app.module.ts` – TypeORM‑Konfiguration (SQLite)
- `src/users/user.entity.ts` – Entity/Businessobjekt
- `src/users/users.service.ts` – Repository‑Zugriff (Data Mapper)
- `src/users/users.controller.ts` – REST‑API

## Starten (lokal)
```bash
npm install
npm run start
```

## Beispiel-Requests
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com"}'

curl http://localhost:3000/users
```

Die Daten werden in `db.sqlite` im Projektverzeichnis gespeichert.

## UI
Rufe `http://localhost:3000/` im Browser auf, um Users anzulegen und anzuzeigen.
