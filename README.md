# AI Data Analysis Workbench

智能数据分析工作台 — 基于 Vue3 + Vite 的全栈 SPA 应用，集成 AI 大模型实时对话、ECharts 数据可视化、自定义 RESTful API。

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | Vue 3 (Composition API + `<script setup>`) |
| Build Tool | Vite 5 |
| Routing | Vue Router 4 |
| State Management | Pinia |
| UI Components | Element Plus |
| Charts | ECharts 5 |
| Markdown | marked + highlight.js |
| HTTP | axios + fetch (SSE streaming) |
| Backend | Express 5 + cors |
| AI API | DeepSeek (OpenAI-compatible, SSE streaming) |

---

## Project Structure

```
Web Work/
├── frontend/                 # Vue3 + Vite SPA
│   ├── src/
│   │   ├── api/              # Axios instance + API calls
│   │   │   ├── index.js      # Axios setup (interceptors, error handling)
│   │   │   ├── chat.js       # SSE streaming chat API
│   │   │   ├── dashboard.js  # Stats + chart data API
│   │   │   └── gallery.js    # Text/image/video API
│   │   ├── assets/styles/
│   │   │   └── main.scss     # Global styles + responsive
│   │   ├── components/
│   │   │   ├── AppLayout.vue      # Layout shell (Header+Main+Footer)
│   │   │   ├── NavBar.vue         # Responsive navigation
│   │   │   ├── ChartCard.vue      # ECharts wrapper (ResizeObserver)
│   │   │   ├── DataCard.vue       # Statistics card
│   │   │   ├── LoadingSpinner.vue
│   │   │   ├── ErrorDisplay.vue
│   │   │   ├── chat/
│   │   │   │   ├── ConversationSidebar.vue
│   │   │   │   ├── ChatMessage.vue     # Markdown rendering
│   │   │   │   ├── ChatInput.vue
│   │   │   │   └── SettingsDialog.vue  # API key + model config
│   │   │   ├── dashboard/
│   │   │   │   └── DateRangeFilter.vue
│   │   │   └── gallery/
│   │   │       ├── TextTab.vue    # Searchable, paginated text list
│   │   │       ├── ImageTab.vue   # Grid + lightbox (keyboard nav)
│   │   │       └── VideoTab.vue   # Video cards + player dialog
│   │   ├── router/index.js   # 5 routes (lazy loaded)
│   │   ├── stores/
│   │   │   ├── settings.js   # API key, model params (localStorage)
│   │   │   ├── chat.js       # Conversations CRUD + SSE streaming
│   │   │   ├── dashboard.js  # Stats + chart data
│   │   │   └── gallery.js    # Text/image/video data
│   │   ├── utils/
│   │   │   ├── charts.js     # ECharts option factories
│   │   │   ├── markdown.js   # marked + highlight.js config
│   │   │   ├── helpers.js    # UUID generator
│   │   │   └── constants.js  # Config constants
│   │   ├── views/
│   │   │   ├── HomePage.vue
│   │   │   ├── ChatPage.vue
│   │   │   ├── DashboardPage.vue
│   │   │   ├── GalleryPage.vue
│   │   │   └── NotFoundPage.vue
│   │   ├── App.vue
│   │   └── main.js
│   ├── index.html
│   ├── vite.config.js    # Alias @, proxy /api → localhost:3000
│   └── package.json
├── backend/               # Express.js REST API
│   ├── controllers/
│   │   ├── stats_controller.js
│   │   ├── chart_controller.js     # Query type + date filter
│   │   ├── gallery_controller.js   # Search + pagination
│   │   └── chat_controller.js      # DeepSeek SSE proxy
│   ├── routes/
│   │   ├── stats.js
│   │   ├── chart_data.js
│   │   ├── gallery.js
│   │   ├── chat.js
│   │   └── static_files.js
│   ├── middleware/
│   │   ├── error_handler.js
│   │   └── request_logger.js
│   ├── data/               # Mock JSON data
│   │   ├── stats.json
│   │   ├── chart_data.json
│   │   ├── gallery_text.json
│   │   ├── gallery_images.json
│   │   └── gallery_videos.json
│   ├── public/
│   │   ├── images/         # SVG placeholder images
│   │   └── videos/
│   ├── server.js
│   └── package.json
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js >= 18
- npm >= 9

### 1. Start Backend

```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:3000
# Health check: http://localhost:3000/api/health
```

### 2. Start Frontend

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
# Proxies /api → backend on port 3000
```

### 3. Open in Browser

Visit **http://localhost:5173**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check ({ status, timestamp, uptime }) |
| GET | `/api/stats` | Dashboard statistics |
| GET | `/api/chart-data?type=line\|bar\|pie` | Chart data |
| GET | `/api/gallery/text?search=&page=&limit=` | Text data (searchable, paginated) |
| GET | `/api/gallery/images?page=&limit=` | Image metadata (paginated) |
| GET | `/api/gallery/videos?page=&limit=` | Video metadata (paginated) |
| GET | `/api/images/:filename` | Serve static image file |
| GET | `/api/videos/:filename` | Serve static video file |
| POST | `/api/chat` | DeepSeek API proxy (SSE streaming) |

---

## Page Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Home | Hero section, feature cards, stats overview, getting started guide |
| `/chat` | AI Chat | Conversation sidebar, streaming messages, Markdown, settings |
| `/dashboard` | Dashboard | 3 ECharts (line/bar/pie), date range filter, refresh |
| `/gallery` | Gallery | 3 tabs: text (search+pagination), images (grid+lightbox), videos (player) |
| `/*` | 404 | Not found page with back-to-home button |

---

## Key Features

### 1. AI Chat (Streaming)
- SSE streaming with typewriter effect
- Markdown rendering with syntax highlighting (highlight.js)
- Multi-turn conversation management
- API key configuration via settings dialog
- Default model: `deepseek-chat`, configurable to `deepseek-reasoner`
- Conversation history saved to localStorage (max 50 conversations)

### 2. Data Visualization
- Line chart: 12-month revenue trends with area fill
- Bar chart: Revenue vs Cost by sector comparison
- Pie chart: Rose-type distribution chart
- All charts auto-resize via ResizeObserver
- Loading and error states per chart

### 3. Multimedia Gallery
- **Text**: Search filter, category tags, expandable cards, pagination
- **Images**: CSS grid, lightbox with keyboard navigation (arrow keys, escape)
- **Videos**: Card grid with poster thumbnails, dialog player

### 4. Responsive Design
- Breakpoints: 768px (mobile), 1024px (tablet), 1440px (desktop)
- Mobile: hamburger menu, stacked layouts
- CSS custom properties for theming

---

## Architecture Decisions

1. **SSE via fetch (not EventSource)**: DeepSeek uses POST for completions; EventSource only supports GET
2. **Pinia for all state**: Centralized caching, localStorage persistence
3. **Backend as thin proxy**: Chat history lives in Pinia (client-side), backend is stateless
4. **ChartCard as generic wrapper**: Accepts ECharts option object, factory functions in utils/charts.js
5. **Element Plus full import**: Development speed over bundle size

---

## Available Scripts

### Frontend
```bash
npm run dev       # Start Vite dev server
npm run build     # Production build
npm run preview   # Preview production build
```

### Backend
```bash
npm run dev       # Start with nodemon (auto-restart)
npm start         # Start without auto-restart
```

---

## Configuration

### DeepSeek API Key
1. Navigate to `/chat`
2. Click the gear icon (settings)
3. Enter your DeepSeek API key (`sk-...`)
4. Optionally adjust model, temperature, max tokens
5. Click "Test Connection" to verify
6. Save — settings persist in localStorage

### Environment Variables
- Backend: `PORT` (default: 3000)
- Frontend: Proxy configured in `vite.config.js`

---

Built with Vue3 + Element Plus + ECharts + Express. June 2026.
