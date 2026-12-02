# Avisum

Frontend Angular de Avisum: seguridad en transporte público (verificación de conductores, botón de pánico y monitoreo de flota).

## Modos de ejecución

| Modo | Cuándo se usa | API |
| --- | --- | --- |
| Producción (Vercel) | Versión desplegada | Backend real en Render: `https://avisum-api.onrender.com/api/v1` |
| Desarrollo (`npm start`) | Trabajo local con el backend | Backend real en `http://localhost:9090/api/v1` |
| json-server | Sin backend real | `http://localhost:3000/api/v1` (datos en `server/db.json`) |
| API falsa en el navegador | Sin backend ni servidor | Interceptor en `src/app/shared/infrastructure/fake-api` |

## Cómo correrlo

```bash
npm install
npm start        # app en http://localhost:4200
```

Por defecto, `npm start` espera el backend real en `http://localhost:9090/api/v1`.

### Sin backend: API falsa con json-server

```bash
npm run server   # API falsa en http://localhost:3000/api/v1
```

Luego, en `src/environments/environment.development.ts`, cambia `platformProviderApiBaseUrl` a `http://localhost:3000/api/v1`. No subas ese cambio al repositorio.

### Sin backend ni servidor: API falsa en el navegador

En `src/environments/environment.development.ts`, pon `useFakeApi: true`. No subas ese cambio al repositorio.

## Accesos de prueba (con API falsa)

- Conductor: `/conductor/login` con `EMP-001` a `EMP-005`
- Administrador: `/admin/login` con `ADMIN-001`

## Despliegue

La versión desplegada en Vercel usa el backend real publicado en Render (`src/environments/environment.ts`, con `useFakeApi: false`). `vercel.json` redirige todas las rutas a `index.html` para que funcione el router de Angular.
