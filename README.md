# Avisum (UrbanGuard)

Aplicación web Angular de Avisum: sistema de seguridad para conductores de transporte público (verificación del conductor por código o QR, botón de pánico, gestión de turnos y monitoreo de flota).

## Arquitectura

| Componente | Tecnología | Despliegue |
| --- | --- | --- |
| Frontend (este repositorio) | Angular | Vercel: https://avisum-front.vercel.app |
| Backend | Spring Boot, Java 21 | Render (Docker): https://avisum-api.onrender.com/api/v1 |
| Base de datos | MySQL (local) / TiDB Cloud (producción) | TiDB Cloud |
| Correo de bienvenida | API HTTP de Brevo | Enviado desde el backend |

El backend está en su propio repositorio: [avisum-backend](https://github.com/G3-Avisum-OpenSource/avisum-backend). Su documentación interactiva (Swagger UI) está en https://avisum-api.onrender.com/swagger-ui.html.

> En el plan gratuito de Render el backend se suspende por inactividad: la primera petición puede tardar hasta un minuto.

## Modos de ejecución

| Modo | Cuándo se usa | API |
| --- | --- | --- |
| Producción (Vercel) | Versión desplegada | Backend en Render: `https://avisum-api.onrender.com/api/v1` |
| Desarrollo (`npm start`) | Trabajo local con el backend | Backend local: `http://localhost:9090/api/v1` |
| json-server (opcional) | Sin backend | `http://localhost:3000/api/v1` (datos en `server/db.json`) |
| API falsa en el navegador (opcional) | Sin backend ni servidor | Interceptor en `src/app/shared/infrastructure/fake-api` |

json-server y la API falsa son herramientas heredadas del Sprint 2; el flujo normal usa el backend real.

## Cómo correrlo

### 1. Backend (repositorio `avisum-backend`)

Requisitos: Java 21 y MySQL encendido. Desde la raíz del backend:

```bash
./mvnw spring-boot:run
```

- API: `http://localhost:9090/api/v1`
- Swagger UI: `http://localhost:9090/swagger-ui/index.html`
- Al arrancar crea las tablas y carga datos de ejemplo.
- Lee su configuración de variables de entorno (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `CORS_ORIGINS`, `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `APP_URL`, `PORT`). Por defecto usa MySQL local y el puerto 9090. Sin `BREVO_API_KEY` no envía correos.

### 2. Frontend (este repositorio)

```bash
npm install
npm start        # app en http://localhost:4200
```

El backend acepta por defecto el origen `http://localhost:4200` (CORS).

### Alternativa sin backend: json-server

```bash
npm run server   # API falsa en http://localhost:3000/api/v1
```

Luego, en `src/environments/environment.development.ts`, cambia `platformProviderApiBaseUrl` a `http://localhost:3000/api/v1`. No subas ese cambio al repositorio.

### Alternativa sin backend ni servidor: API falsa en el navegador

En `src/environments/environment.development.ts`, pon `useFakeApi: true`. No subas ese cambio al repositorio.

## Accesos de prueba

- Conductor: `/conductor/login` con `EMP-001` a `EMP-005` (datos de ejemplo del backend)
- Administrador: `/admin/login` con `ADMIN-001` (cuenta fija definida en el frontend)

## Despliegue

- **Frontend:** Vercel. `src/environments/environment.ts` apunta al backend de Render con `useFakeApi: false`, y `vercel.json` redirige todas las rutas a `index.html` para el router de Angular.
- **Backend:** Render (Web Service con Docker). La base de datos está en TiDB Cloud y la configuración sensible se define como variables de entorno en Render.
