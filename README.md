# Snake Game

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![pnpm](https://img.shields.io/badge/pnpm-ready-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

Implementación del juego clásico Snake construida con React y Vite

<img width="800" height="449" alt="running" src="https://github.com/user-attachments/assets/0968719f-86e3-488e-9e2d-2d0b5a49ec86" />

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

## Cómo jugar

- Usa las flechas del teclado o las teclas W/A/S/D para mover la serpiente.
- Come la comida que aparece en el tablero para aumentar tu puntuación y hacerla más larga.
- Evita chocar contra los bordes del tablero y contra tu propia cola; si ocurre, el juego termina.
- Pausa, reinicia o vuelve a la pantalla de inicio desde los controles del juego.
