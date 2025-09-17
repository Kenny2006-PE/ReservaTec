## ReservaTec Backend

Backend Express + TypeScript con arquitectura modular por dominio.

### Estructura

```
src/
  app/server.ts                # Bootstrap
  modules/
    profile/
      domain/                  # Modelos y puertos
      application/             # Casos de uso
      infrastructure/          # Adaptadores (InMemory, DB futura)
      interfaces/              # HTTP (routers/controllers)
```

### Scripts

- `npm run dev` ejecuta servidor con tsx watch.
- `npm run build` compila a dist.
- `npm start` ejecuta compilado.

### Variables de entorno

Crear `.env` (opcional):

```
PORT=4000
```

### Próximos pasos

- Sustituir repositorio en memoria por persistencia (Postgres/Mongo).
- Autenticación / autorización (JWT / Session).
- Logger estructurado (pino / winston).
- Manejo de errores centralizado.
