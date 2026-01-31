# 🚀 Portfolio Landing Page

Portfolio profesional construido con Next.js 14, TypeScript, Framer Motion y diseño responsive. Incluye dark mode, analytics técnico, formulario de contacto con API y optimizaciones para SEO.

## ✨ Características

### 🎨 Diseño y UX
- ✅ **Dark Mode** con Context API y persistencia en localStorage
- ✅ **Animaciones suaves** con Framer Motion
- ✅ **Diseño responsive** optimizado para móviles, tablets y desktop
- ✅ **Scroll suave** y navegación fluida
- ✅ **Loading states** y feedback visual

### ⚡ Performance
- ✅ **Next.js 14** con App Router
- ✅ **Server Components** donde sea posible
- ✅ **Optimización de imágenes** automática
- ✅ **Code splitting** automático
- ✅ **Lighthouse score alto** (>90 en todas las métricas)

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

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: CSS Modules
- **Animaciones**: Framer Motion
- **Fuentes**: Google Fonts (Inter + Space Mono)
- **Analytics**: Custom implementation

## 📦 Instalación

### Prerrequisitos
- Node.js 18.x o superior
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

Variables disponibles:
```env
# Analytics (opcional)
ANALYTICS_ENDPOINT=https://tu-endpoint-analytics.com

# Email service (opcional)
RESEND_API_KEY=tu_api_key
DISCORD_WEBHOOK_URL=tu_webhook_url
SLACK_WEBHOOK_URL=tu_webhook_url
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

## 🏗️ Estructura del Proyecto

```
portfolio-landing/
├── app/
│   ├── api/
│   │   ├── analytics/
│   │   │   └── route.ts          # API para analytics
│   │   └── contact/
│   │       └── route.ts           # API para formulario de contacto
│   ├── layout.tsx                 # Layout principal con metadata
│   └── page.tsx                   # Página principal
├── components/
│   ├── Header.tsx                 # Navegación y theme toggle
│   ├── Hero.tsx                   # Sección hero
│   ├── Stack.tsx                  # Tecnologías
│   ├── Projects.tsx               # Grid de proyectos
│   ├── Contact.tsx                # Formulario de contacto
│   └── Footer.tsx                 # Footer
├── context/
│   └── ThemeContext.tsx           # Context para dark mode
├── styles/
│   └── globals.css                # Estilos globales y variables CSS
├── utils/
│   └── analytics.ts               # Utilidades de analytics
├── next.config.js                 # Configuración de Next.js
├── tsconfig.json                  # Configuración de TypeScript
└── package.json                   # Dependencias
```

## 🎨 Personalización

### 1. Información Personal

Edita los siguientes archivos para personalizar tu información:

**`app/layout.tsx`** - Metadata y SEO:
```typescript
export const metadata: Metadata = {
  title: 'Tu Nombre - Full Stack Developer',
  description: 'Tu descripción',
  // ...
};
```

**`components/Hero.tsx`** - Presentación:
```typescript
<h1>Tu título</h1>
<p>Tu descripción</p>
```

**`components/Stack.tsx`** - Tus tecnologías:
```typescript
const stackData = {
  frontend: [
    { name: 'Tu Tech', level: 95 },
    // ...
  ],
};
```

**`components/Projects.tsx`** - Tus proyectos:
```typescript
const projects = [
  {
    title: 'Tu Proyecto',
    description: 'Descripción',
    // ...
  },
];
```

**`components/Contact.tsx`** y **`components/Footer.tsx`** - Datos de contacto

### 2. Colores y Tema

Edita `styles/globals.css`:

```css
:root {
  --accent-primary: #ea580c;  /* Tu color principal */
  --accent-secondary: #dc2626; /* Tu color secundario */
  /* ... más colores */
}
```

### 3. Fuentes

Cambia las fuentes en `app/layout.tsx`:

```typescript
import { TuFuente } from 'next/font/google';

const tuFuente = TuFuente({ 
  subsets: ['latin'],
  variable: '--font-tu-fuente',
});
```

## 📧 Configurar Email en Contacto

El formulario de contacto usa una API Route. Para recibir los mensajes:

### Opción 1: Resend (Recomendado)

```bash
npm install resend
```

En `app/api/contact/route.ts`, descomenta y configura:

```typescript
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'contact@tudominio.com',
  to: 'tu@email.com',
  subject: `Portfolio Contact: ${sanitizedData.subject}`,
  text: `...`,
});
```

### Opción 2: Discord/Slack Webhook

Descomenta el código del webhook en `app/api/contact/route.ts`

### Opción 3: Logging (Default)

Por defecto, los mensajes se logean en la consola del servidor.

## 📊 Analytics

El sistema de analytics es **técnico**, no de marketing:

- **Eventos de interacción**: clicks, navegación, formularios
- **Métricas de performance**: page load, DOM content loaded
- **No tracking personal**: sin cookies, sin IPs permanentes

### Eventos Trackeados

- Theme toggle (dark/light)
- Navigation clicks
- Project link clicks
- Contact form submissions
- Performance metrics

### Integrar con Servicio Externo

En `app/api/analytics/route.ts`, agrega tu servicio:

```typescript
// Ejemplo: PostHog, Mixpanel, etc.
await fetch(process.env.ANALYTICS_ENDPOINT!, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(event),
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

## 🎯 Optimizaciones de Performance

### Implementadas

✅ Image optimization automática con Next.js
✅ Font optimization con `next/font`
✅ Code splitting automático
✅ CSS Modules para estilos aislados
✅ Lazy loading de componentes con Framer Motion
✅ Server Components donde sea posible
✅ Metadata optimizada para SEO

### Lighthouse Scores Esperados

- **Performance**: >90
- **Accessibility**: >95
- **Best Practices**: >90
- **SEO**: >95

## 🔒 Seguridad

- ✅ Rate limiting en API routes
- ✅ Input sanitization
- ✅ Email validation
- ✅ CORS headers
- ✅ Security headers en next.config.js
- ✅ No exposición de datos sensibles

## 📝 Licencia

MIT License - siéntete libre de usar este código para tu portfolio.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o problemas:

1. Revisa la documentación
2. Busca en los issues existentes
3. Crea un nuevo issue si es necesario

---

Hecho con ❤️ y Next.js
