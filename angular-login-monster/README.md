# Login Animado Monster - Angular

Proyecto Angular con el login animado del monstruo.

## Estructura del proyecto

```
src/
├── app/
│   ├── app.component.ts         # Componente raíz (standalone)
│   └── login/
│       ├── login.component.ts   # Lógica del login + animaciones
│       ├── login.component.html # Template del formulario
│       └── login.component.css  # Estilos del componente
├── assets/
│   └── img/
│       ├── idle/   # Monster mirando en distintas direcciones (1-5)
│       ├── read/   # Monster leyendo el campo usuario (1-4)
│       └── cover/  # Monster cubriendo los ojos (1-8)
├── index.html
├── main.ts
└── styles.css
```

## Instalación y uso

```bash
npm install
ng serve
```

## Funcionalidades

- El monstruo **sigue el cursor** del mouse cuando no hay foco en ningún input.
- Al enfocar el **campo usuario**, el monstruo mira y lee según la longitud del texto escrito.
- Al enfocar el **campo contraseña**, el monstruo se cubre los ojos con una animación.
- Al salir del campo contraseña, el monstruo se descubre los ojos.

## Tecnologías

- Angular 17 (standalone components)
- TypeScript
- CSS puro (sin frameworks)
