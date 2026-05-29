# Snake Game — React + Vite

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![pnpm](https://img.shields.io/badge/pnpm-ready-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

Implementación del juego clásico Snake construida con React y Vite

## Ejecución 

```bash
pnpm install
pnpm dev
```

**Ejecutandose en** [http://localhost:5173](http://localhost:5173)

Para generar la versión de producción:

```bash
pnpm build
pnpm preview
```

## Ejecución con Docker

```bash
docker compose up --build
```

**Ejecutandose en** [http://localhost:5173](http://localhost:5173)

## Estructura del proyecto

```
src/
├── components/
│   ├── Board/
│   │   ├── Board.jsx
│   │   └── Board.css
│   ├── Controls/
│   │   ├── Controls.jsx
│   │   └── Controls.css
│   ├── Food/
│   │   ├── Food.jsx
│   │   └── Food.css
│   ├── Game/
│   │   ├── Game.jsx
│   │   └── Game.css
│   ├── Score/
│   │   ├── Score.jsx
│   │   └── Score.css
│   ├── Snake/
│   │   ├── Snake.jsx
│   │   └── Snake.css
│   └── StartScreen/
│       ├── StartScreen.jsx
│       └── StartScreen.css
├── hooks/
│   ├── useGameLoop.js  # Hook para el loop de juego con setInterval
│   └── useKeyboard.js  # Hook para escuchar teclas de dirección
├── App.jsx
├── main.jsx
└── index.css
globales, reset, tipografía
```