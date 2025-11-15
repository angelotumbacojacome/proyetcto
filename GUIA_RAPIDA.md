# 📚 GUÍA RÁPIDA - Tu Proyecto Angular

## 📁 ESTRUCTURA DE ARCHIVOS Y PARA QUÉ SIRVEN

### 🎨 **ARCHIVOS DE DISEÑO (HTML + CSS)**

#### 1. `header.html` y `header.css`
- **Qué es**: La barra de navegación superior (navbar)
- **Qué muestra**: "RockDeveloper" + botón "Iniciar Sesión"
- **Diseño**: Bootstrap navbar dark
- **Ubicación**: `src/app/header/header.html

#### 2. `pagina-inicial.html` y `pagina-inicial.css`
- Qué es: La sección principal/hero de tu página
- Qué muestra: Título grande + descripción + botón "Conoce más"
- Diseño: Sección azul con gradiente
- Ubicación: `src/app/pagina-inicial/`

#### 3. `copyright.html` y `copyright.css`
- Qué es: El pie de página (footer)
- Qué muestra: Copyright © 2025 RockDeveloper
- Diseño: Footer blanco centrado
- Ubicación: `src/app/copyright/`

---

## 🔧 ARCHIVOS DE LÓGICA (TypeScript)

### `header.ts`, `pagina-inicial.ts`, `copyright.ts`
- Para qué sirven: Contienen la LÓGICA y FUNCIONALIDAD de cada componente
- Qué hacen:
  - Manejan eventos (click, hover, etc.)
  - Aplican funciones cuando el usuario interactúa
  - Controlan variables y datos
  - Se comunican con servicios

### Ejemplo de lógica que puedes agregar:
```typescript
// En header.ts
export class Header {
  abrirLogin() {
    console.log('Usuario quiere iniciar sesión');
    // Aquí tu lógica para abrir login
  }
}
```

---

## 🗺️ RUTAS (Navigate entre páginas)

### `app.routes.ts`
- Para qué sirve: Define las rutas de tu aplicación
- Rutas que puedes crear:
  - `/` → Página principal
  - `/login` → Página de login
  - `/dashboard` → Panel de control
  - `/perfil` → Perfil del usuario

### Cómo agregar rutas:
```typescript
export const routes: Routes = [
  { path: '', component: PaginaInicialComponent },
  { path: 'login', component: LoginComponent },
];
```

---

## 📦 `app.html` (TEMPLATE PRINCIPAL)
- Qué es: Tu página principal que contiene TODO
- Actualmente tiene:
  ```html
  <app-header></app-header>      <!-- Navbar superior -->
  <app-pagina-inicial></app-pagina-inicial>  <!-- Contenido principal -->
  <app-copyright></app-copyright>  <!-- Footer -->
  ```

---

## 📝 `app.ts` (COMPONENTE PRINCIPAL)
- Para qué sirve: El componente raíz de toda tu aplicación
- Qué hace: Importa todos los demás componentes
- Archivo clave: Define qué componentes vas a usar

---

## 🎨 `styles.css` (ESTILOS GLOBALES)
- Para qué sirve: CSS que aplica a TODA la aplicación
- Úsalo para: Estilos que quieras compartir en todas las páginas

---

## 🏗️ `angular.json`
- Para qué sirve: Configuración del proyecto
- Qué tiene: Bootstrap, rutas de archivos, configuración de build
- Importante: Aquí está cargado Bootstrap (línea 28)

---

# 🚀 CÓMO AGREGAR FUNCIONALIDAD

## 📍 CASO 1: Hacer que "Iniciar Sesión" abra un login

### Paso 1: Crear el componente Login
```bash
ng generate component login
```

### Paso 2: Agregar la ruta en `app.routes.ts`
```typescript
import { LoginComponent } from './login/login';
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
];
```

### Paso 3: Modificar `header.ts` para manejar el click
```typescript
import { Router } from '@angular/router';

export class Header {
  constructor(private router: Router) {}
  
  abrirLogin() {
    this.router.navigate(['/login']);
  }
}
```

### Paso 4: Conectar el click en `header.html`
```html
<button class="btn btn-primary" (click)="abrirLogin()">
  Iniciar Sesión
</button>
```

---

## 📍 CASO 2: Agregar diseño a cada cosa

### Para diseño de componentes individuales:
- Usa: `componente.css` (ej: `header.css`)
- Estilos solo para ese componente

### Para diseño global (toda la app):
- Usa: `styles.css`
- Estilos compartidos

### Para clases de Bootstrap:
- Úsalas directamente en los `.html`
- Ya están disponibles globalmente

---

## 📍 CASO 3: Agregar más componentes

### Ejemplo: Agregar sección "Servicios"

1. **Crear componente**:
   ```bash
   ng generate component servicios
   ```

2. **Agregar HTML** en `servicios.html`:
   ```html
   <section class="container my-5">
     <h2>Nuestros Servicios</h2>
   </section>
   ```

3. **Importar en `app.ts`**:
   ```typescript
   import { ServiciosComponent } from './servicios/servicios';
   imports: [Header, PaginaInicial, Copyright, ServiciosComponent]
   ```

4. **Usar en `app.html`**:
   ```html
   <app-header></app-header>
   <app-pagina-inicial></app-pagina-inicial>
   <app-servicios></app-servicios>
   <app-copyright></app-copyright>
   ```

---

## 🎯 RESUMEN RÁPIDO

| Tipo de Archivo | Ubicación | Para qué sirve |
|----------------|-----------|----------------|
| **HTML** | `componente.html` | Diseño visual |
| **CSS** | `componente.css` | Estilos visuales |
| **TypeScript** | `componente.ts` | Lógica y funcionalidad |
| **Rutas** | `app.routes.ts` | Navegación entre páginas |
| **Bootstrap** | `angular.json` | Framework CSS ya instalado |
| **Template principal** | `app.html` | Estructura general |

---

## 💡 CONSEJOS

1. **Diseño visual** → Modifica los archivos `.html` y `.css`
2. **Funcionalidad** → Modifica los archivos `.ts`
3. **Rutas** → Agrega en `app.routes.ts`
4. **Click events** → Usa `(click)="funcion()"` en HTML
5. **Bootstrap** → Ya lo tienes, úsalo directamente

---

## 🎨 PATRÓN TÍPICO DE TRABAJO

```html
<!-- 1. En el HTML (diseño) -->
<button (click)="abrirLogin()">Iniciar Sesión</button>
```

```typescript
// 2. En el TS (lógica)
export class Header {
  abrirLogin() {
    // Tu código aquí
    console.log('Abriendo login...');
  }
}
```

```css
/* 3. En el CSS (estilos) */
.btn {
  border-radius: 10px;
}
```


