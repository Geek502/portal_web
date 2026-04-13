# Portal Web - Ecosistema de Microservicios

## Descripción

Ecosistema de microservicios compuesto por un backend API y un frontend de monitoreo. El dashboard muestra en tiempo real el estado de los servicios registrados mediante tarjetas con indicadores visuales (verde = online, rojo = offline).

---

## Arquitectura

```
portal_web/
├── backend/                  # API Core (Express + Prisma)
│   ├── prisma/
│   │   ├── schema.prisma     # Modelos de datos (Service, Log)
│   │   ├── seed.ts           # Script de datos iniciales
│   │   └── dev.db            # Base de datos SQLite
│   ├── src/
│   │   ├── index.ts          # Servidor Express (puerto 4000)
│   │   └── routes.ts         # Endpoints API
│   ├── .env                  # Variables de entorno
│   ├── package.json
│   └── tsconfig.json
└── frontend/                 # Portal de Monitoreo (Next.js)
    ├── app/
    │   ├── globals.css       # Estilos globales con Tailwind
    │   ├── layout.tsx        # Layout raíz
    │   └── page.tsx          # Dashboard principal
    ├── next.config.ts
    ├── tailwind.config.ts
    ├── postcss.config.js
    ├── package.json
    └── tsconfig.json
```

---

## Stack Tecnológico

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- SQLite
- CORS (origin: *)
- dotenv

### Frontend
- Next.js 15 (App Router)
- React 19
- Tailwind CSS 3
- TypeScript

---

## Modelos de Datos

### Service
| Campo  | Tipo   | Descripción                    |
|--------|--------|--------------------------------|
| id     | Int    | ID autoincremental             |
| name   | String | Nombre del servicio            |
| url    | String | URL del servicio               |
| status | String | Estado ("online" / "offline")  |
| logs   | Log[]  | Relación con logs              |

### Log
| Campo     | Tipo     | Descripción                  |
|-----------|----------|------------------------------|
| id        | Int      | ID autoincremental           |
| message   | String   | Mensaje del log              |
| timestamp | DateTime | Fecha de creación automática |
| serviceId | Int      | FK hacia Service             |

---

## Endpoints API

| Método | Ruta           | Descripción                                      |
|--------|----------------|--------------------------------------------------|
| GET    | /api/status    | Devuelve todos los servicios con sus últimos 5 logs |
| POST   | /api/logs      | Crea un log. Body: `{ message, serviceId }`      |

---

## Datos Seed

Se cargan 5 servicios de ejemplo al ejecutar `npm run db:seed`:

| Servicio              | URL                    | Estado  |
|-----------------------|------------------------|---------|
| API Gateway           | http://localhost:4000  | online  |
| Auth Service          | http://localhost:4001  | online  |
| Payment Service       | http://localhost:4002  | offline |
| Notification Service  | http://localhost:4003  | online  |
| Storage Service       | http://localhost:4004  | offline |

---

## Cómo Levantar

### 1. Backend

```bash
cd portal_web/backend
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Corre en `http://localhost:4000`

### 2. Frontend

```bash
cd portal_web/frontend
npm install
npm run dev
```

Corre en `http://localhost:3000`

---

## Scripts Disponibles

### Backend
| Script       | Comando              | Descripción                        |
|--------------|----------------------|------------------------------------|
| `dev`        | `tsx watch src/index.ts` | Servidor en modo desarrollo    |
| `build`      | `tsc`                | Compila TypeScript a JavaScript    |
| `start`      | `node dist/index.js` | Ejecuta el build de producción     |
| `db:push`    | `prisma db push`     | Sincroniza schema con la BD        |
| `db:seed`    | `tsx prisma/seed.ts` | Carga datos iniciales              |

### Frontend
| Script  | Comando             | Descripción                  |
|---------|---------------------|------------------------------|
| `dev`   | `next dev --port 3000` | Servidor en modo desarrollo |
| `build` | `next build`        | Build de producción          |
| `start` | `next start`        | Ejecuta el build             |

---

## Configuración

### Variables de Entorno (backend/.env)

```env
DATABASE_URL="file:./dev.db"
PORT=4000
```

### CORS

Configurado para aceptar cualquier origen (`origin: "*"`).

### Base de Datos

SQLite local almacenada en `backend/prisma/dev.db`. Se genera automáticamente al ejecutar `prisma db push`.
