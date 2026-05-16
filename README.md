# YouTube Search API

Buscador de videos de YouTube con backend Nest.js y frontend Next.js 15.

## 🚀 Tech Stack

- **Backend**: Nest.js + TypeScript + @nestjs/axios + @nestjs/config
- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **UI**: Componentes personalizados estilo YouTube (dark mode)

## 📋 Requisitos

- Node.js 20+
- npm o yarn
- YouTube Data API v3 Key

## 🔑 Cómo obtener la API Key de YouTube

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Navega a **APIs & Services > Library**
4. Busca y habilita **YouTube Data API v3**
5. Ve a **APIs & Services > Credentials**
6. Click en **Create Credentials > API Key**
7. Copia la API Key y úsala en las variables de entorno

## ⚡ Instalación

### Opción 1: Desarrollo Local

**1. Clona el proyecto y entra al directorio:**

```bash
cd youtube-search-api
```

**2. Configura las variables de entorno:**

```bash
# Copia el archivo de ejemplo
cp .env.example .env

# Edita .env y agrega tu API Key de YouTube
YOUTUBE_API_KEY=tu_api_key_aqui
```

**3. Instala las dependencias del backend:**

```bash
cd backend
npm install
```

**4. Inicia el backend:**

```bash
npm run start:dev
# Backend disponible en http://localhost:3001
```

**5. En otra terminal, instala las dependencias del frontend:**

```bash
cd frontend
npm install
```

**6. Inicia el frontend:**

```bash
npm run dev
# Frontend disponible en http://localhost:3000
```

### Opción 2: Docker Compose

```bash
# desde la raíz del proyecto
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## 🎨 Funcionalidades

- ✅ Barra de búsqueda centrada (estilo YouTube)
- ✅ Grilla responsiva (4 columnas desktop, 2 mobile)
- ✅ Cards con thumbnail, título, canal, fecha, duración
- ✅ Infinite scroll con pagination
- ✅ Modal con reproductor embebido
- ✅ Filtros: relevancia, fecha, vistas, rating
- ✅ Dark mode por defecto

## 📁 Estructura del Proyecto

```
youtube-search-api/
├── backend/                 # Nest.js API
│   ├── src/
│   │   ├── main.ts        # Entry point
│   │   ├── app.module.ts  # Root module
│   │   └── youtube/       # YouTube module
│   │       ├── youtube.service.ts
│   │       ├── search.controller.ts
│   │       └── dto/
│   └── Dockerfile
├── frontend/               # Next.js 15 App
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx   # Home page
│   │   │   ├── layout.tsx # Root layout
│   │   │   ├── actions.ts # Server Actions
│   │   │   └── types.ts   # TypeScript types
│   │   └── components/    # React components
│   └── Dockerfile
├── docker-compose.yml
└── .env.example
```

## 🔌 Endpoints del Backend

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/search?q=...&order=...&pageToken=...` | Buscar videos |
| GET | `/api/videos/:id` | Obtener detalles de video |

## 📝 Variables de Entorno

| Variable | Descripción | Default |
|----------|-------------|---------|
| `YOUTUBE_API_KEY` | API Key de YouTube Data API v3 | (requerido) |
| `PORT` | Puerto del backend | 3001 |
| `NEXT_PUBLIC_API_URL` | URL del backend | http://localhost:3001 |

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test
```

## 📄 Licencia

MIT# yt-search-api
