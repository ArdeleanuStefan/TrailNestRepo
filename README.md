# TrailNest

Aplicație web pentru trasee montane, cazări glamping, recenzii și rezervări.  
Proiect la **AWBD** 

Backend-ul e Spring Boot, iar partea publică e făcută în React. Panoul de administrare e în Thymeleaf, la `/admin`.

---

## Tehnologii

- **Backend:** Spring Boot 3.4, JPA, Spring Security, Thymeleaf
- **DB:** PostgreSQL când rulezi local (`dev`), H2 in-memory la teste (`test`)
- **Frontend:** React + Vite (sursele sunt în `src/`, build-ul ajunge în `static/`)
- **Teste:** JUnit 5, Mockito, JaCoCo

La pornire, pe profilul `dev`, se inserează automat date demo (trasee, regiuni, useri etc.) dacă baza e goală.

---

## Pornire rapidă

Pentru a rula folosim: Java, Maven, Node și Docker (doar pentru PostgreSQL).

```bash
npm install
docker compose up -d
npm run start
```


- **http://localhost:8080** — site-ul React
- **http://localhost:8080/admin** — panou admin

Conturi demo:
- `admin` / `admin123` (rol ADMIN)
- `user` / `user123` (rol USER)

Teste + coverage:

```bash
mvn verify
```

Raport JaCoCo: `target/site/jacoco/index.html`

---

## Medii (profile)

| Profil | Unde | Bază de date |
|--------|------|--------------|
| `dev` (default) | `application-dev.yml` | PostgreSQL `localhost:5432/trailnest` |
| `test` | `application-test.yml` | H2 in-memory |

Docker pornește doar PostgreSQL — aplicația Java rulează direct pe mașină, nu în container.

Credențiale DB (din `docker-compose.yml`): user `trailnest`, parolă `trailnest`.

---

## Structură

```
src/main/java/com/trailnest/
  entity/       — modele JPA
  repository/   — Spring Data
  service/      — logică business
  controller/   — Thymeleaf (/admin)
  api/          — REST JSON (/api)
  config/       — Security, seed date
  security/     — încărcare useri din DB
  aspect/       — logging AOP pe service

src/main/resources/
  templates/    — pagini admin
  static/       — React build + assets

src/            — surse React (pages, components, stores)
src/test/       — unit + integration tests
postman/        — colecție pentru API
```

---

## Model de date

![Diagramă ER](docs/er-diagram.png)

Entități: `User`, `UserProfile`, `Region`, `Category`, `Trail`, `Glamping`, `Review`, `Booking`.

Relații folosite: `@OneToOne`, `@OneToMany` / `@ManyToOne`, `@ManyToMany` (ex. user ↔ trail la favorite, trail ↔ category).

---

## Securitate

Userii sunt în PostgreSQL. La login, `CustomUserDetailsService` îi citește din DB.

Parolele sunt hash-uite cu BCrypt — în DB nu stă parola în clar.

Roluri: `USER` și `ADMIN`. Adminul are acces la tot în `/admin`; userul obișnuit poate lucra la recenzii și rezervări.

Login admin custom: `/admin/login`. Logout: POST `/admin/logout`.


---

## API și Postman

REST public (citire + auth):
- `GET /api/trails`, `GET /api/trails/{id}`
- `GET /api/glampings`, `GET /api/glampings/{id}`
- `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me`, `POST /api/auth/logout`

CRUD-ul complet pentru toate entitățile e în Thymeleaf (`/admin`), nu în REST.

Importă `postman/TrailNest.postman_collection.json` + environment-ul din același folder.

---

## Logging

- consolă + `logs/trailnest.log`
- erori separate în `logs/errors.log`
- `ServiceLoggingAspect` loghează apelurile din `service`
