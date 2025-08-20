# Gestión de Proyectos y Tareas

Una aplicación web desarrollada en Angular para la gestión de proyectos y tareas, que consume APIs públicas y implementa características modernas de desarrollo frontend.

## 🚀 Características

- **Autenticación simulada** con persistencia en LocalStorage
- **Gestión de proyectos** con datos obtenidos de JSONPlaceholder API
- **Sistema de tareas** asociadas a cada proyecto
- **Formularios reactivos** con validaciones personalizadas
- **Lazy Loading** para optimización de módulos
- **Protección de rutas** mediante Guards
- **Modales de confirmación** para eliminación de elementos
- **Manejo de errores HTTP** con mensajes informativos
- **Interfaz responsiva** con Angular Material

## 🛠️ Tecnologías Utilizadas

- **Angular** 19.2.0
- **Angular Material** 19.2.0
- **TypeScript** 5.7.2
- **RxJS** 7.8.0
- **JSONPlaceholder API** para datos de prueba

## 📋 Prerrequisitos

Antes de ejecutar la aplicación, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [npm](https://www.npmjs.com/) (normalmente viene con Node.js)
- [Angular CLI](https://angular.io/cli) (opcional, pero recomendado)

```bash
npm install -g @angular/cli
```

## 🔧 Instalación

1. **Clona el repositorio**
   ```bash
   git clone <url-de-tu-repositorio>
   cd gestion-proyectos
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Ejecuta la aplicación**
   ```bash
   ng serve
   ```
   o
   ```bash
   npm start
   ```

4. **Abre tu navegador**
   
   Navega a `http://localhost:4200/`

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── auth/                 # Módulo de autenticación
│   │   ├── login/           # Componente de login
│   │   ├── auth.service.ts  # Servicio de autenticación
│   │   └── auth.guard.ts    # Guard para proteger rutas
│   ├── core/                # Módulo core (servicios compartidos)
│   │   ├── guards/          # Guards de la aplicación
│   │   ├── http/            # Servicios HTTP
│   │   └── notifications/   # Sistema de notificaciones
│   ├── projects/            # Módulo de proyectos (lazy loaded)
│   │   ├── models/          # Modelos de datos
│   │   ├── pages/           # Páginas del módulo
│   │   ├── services/        # Servicios del módulo
│   │   └── projects-routing.module.ts
│   ├── shared/              # Módulo compartido
│   │   ├── components/      # Componentes reutilizables
│   │   ├── dialogs/         # Modales y diálogos
│   │   └── validators/      # Validadores personalizados
│   └── tasks/               # Módulo de tareas (lazy loaded)
│       ├── models/          # Modelos de datos
│       ├── pages/           # Páginas del módulo
│       ├── services/        # Servicios del módulo
│       └── tasks-routing.module.ts
```

## 🔐 Autenticación

La aplicación incluye un sistema de autenticación simulado:

- **Usuario de prueba**: Cualquier email válido
- **Contraseña**: Cualquier contraseña (mínimo 6 caracteres)
- El estado de autenticación se persiste en LocalStorage
- Las rutas están protegidas mediante Guards

## 📡 APIs Utilizadas

La aplicación consume las siguientes APIs de JSONPlaceholder:

- **Proyectos**: `https://jsonplaceholder.typicode.com/users`
- **Tareas**: `https://jsonplaceholder.typicode.com/todos`

## ✨ Funcionalidades Principales

### Gestión de Proyectos
- ✅ Listado de proyectos obtenidos de la API
- ✅ Creación de nuevos proyectos
- ✅ Edición de proyectos existentes
- ✅ Eliminación con confirmación modal

### Gestión de Tareas
- ✅ Visualización de tareas por proyecto
- ✅ Creación y edición de tareas
- ✅ Cambio de estado (completada/pendiente)
- ✅ Eliminación con confirmación

### Características Técnicas
- ✅ Lazy Loading para módulos de proyectos y tareas
- ✅ Formularios reactivos con validaciones
- ✅ Manejo centralizado de errores HTTP
- ✅ Interfaz responsive con Angular Material
- ✅ Guards para protección de rutas

## 🧪 Ejecutar Pruebas

```bash
# Pruebas unitarias
ng test

# Pruebas con coverage
ng test --code-coverage
```

## 🏗️ Compilar para Producción

```bash
ng build --configuration production
```

Los archivos compilados se guardarán en el directorio `dist/`.

## 🔧 Configuración de Desarrollo

### Variables de Entorno
La aplicación utiliza el archivo `src/environments/environment.ts` para configuraciones:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://jsonplaceholder.typicode.com'
};
```

### Comandos Útiles

```bash
# Generar un nuevo componente
ng generate component nombre-componente

# Generar un nuevo servicio
ng generate service nombre-servicio

# Generar un nuevo módulo
ng generate module nombre-modulo

# Ejecutar en modo desarrollo con recarga automática
ng serve --open
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

[Tu Nombre] - [tu-email@ejemplo.com]

## 🙏 Agradecimientos

- [Angular](https://angular.io/) por el framework
- [Angular Material](https://material.angular.io/) por los componentes UI
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) por la API de pruebas

---

**Nota**: Esta aplicación fue desarrollada como parte de una prueba técnica para demostrar habilidades en Angular, incluyendo el consumo de APIs, formularios reactivos, lazy loading, y mejores prácticas de desarrollo.