# 🚀 Portfolio Landing Page

Portfolio profesional construido con Next.js 22, TypeScript, Framer Motion y diseño responsive. Incluye dark mode, analytics técnico, formulario de contacto con API y optimizaciones para SEO.

## ✨ Características

### 🎨 Diseño y UX
- ✅ **Dark Mode** con Context API y persistencia en localStorage
- ✅ **Animaciones suaves** con Framer Motion
- ✅ **Diseño responsive** optimizado para móviles, tablets y desktop
- ✅ **Scroll suave** y navegación fluida
- ✅ **Loading states** y feedback visual

### 🔧 Funcionalidades Técnicas
- ✅ **API Routes** para formulario de contacto
- ✅ **Rate limiting** en endpoints
- ✅ **Validación de datos** en cliente y servidor
- ✅ **Analytics técnico** (no marketing) con eventos personalizados
- ✅ **SEO optimizado** con meta tags completos
- ✅ **TypeScript** para type safety

### 📱 Secciones
1. **Hero** - Presentación con animaciones
2. **Stack** - Tecnologías con barras de progreso animadas
3. **Proyectos** - Grid de proyectos con estadísticas
4. **Contacto** - Formulario funcional con API
5. **Footer** - Links y información

## 📦 Instalación

### Prerrequisitos
- Node.js 22.14.0 o superior
- npm, yarn, o pnpm

### Pasos

1. **Clonar el repositorio**
```bash
git clone <tu-repo>
cd portfolio-landing
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. **Configurar variables de entorno (opcional)**
```bash
cp .env.example .env.local
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.


## 🎨 Personalización

### 1. Colores y Tema

Edita `styles/globals.css`:

```css
:root {
  --accent-primary: #ea580c;  /* Tu color principal */
  --accent-secondary: #dc2626; /* Tu color secundario */
  /* ... más colores */
}
```

### 2. Fuentes

Cambia las fuentes en `app/layout.tsx`:

```typescript
import { TuFuente } from 'next/font/google';

const tuFuente = TuFuente({ 
  subsets: ['latin'],
  variable: '--font-tu-fuente',
});
```

## 🚀 Despliegue

### Vercel (Recomendado)

1. Push tu código a GitHub
2. Importa el proyecto en [Vercel](https://vercel.com)
3. Configura las variables de entorno
4. Deploy automático

### Netlify

1. Push a GitHub
2. Conecta con [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`

### Docker

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## 📝 Licencia

MIT License - siéntete libre de usar este código para tu portfolio.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request


Hecho con ❤️ y Next.js
