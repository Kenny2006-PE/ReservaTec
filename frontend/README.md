## ReservaTec Frontend

Arquitectura modular por dominio (feature-first) usando Next.js 14 (App Router) + TypeScript + Tailwind.

### Estructura

```
src/
  app/               # Entrypoints de rutas Next (app router)
  modules/
    profile/
      domain/        # Entidades, interfaces
      application/   # Casos de uso
      infrastructure/# Adaptadores (fetch, etc)
      ui/            # Componentes específicos de feature
  shared/            # (Futuro) componentes/utilidades cross
```

### Scripts

`npm run dev` iniciar en modo desarrollo.

### Variables de entorno

Crear `.env.local`:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

### Próximos pasos sugeridos

- Autenticación real.
- Persistencia real backend (DB) y repositorios HTTP en frontend.
- Manejo de estado global (React Query / Zustand) si crece.
