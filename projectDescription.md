# 🚗 AutoChronicles — Cars History Web Blog

## Project Overview

**AutoChronicles** is a modern web blog application dedicated to the rich and fascinating history of automobiles. From the first horseless carriages to the electric revolution, this platform lets enthusiasts read, write, and explore the stories behind iconic cars and automotive milestones.

---

## 🎯 Core Features

### 📝 Blog CRUD Operations
- **Create** new blog posts with rich text, images, tags, and categories
- **Read** individual blog articles with full detail pages
- **Update** existing posts via an authenticated editor
- **Delete** posts with confirmation dialogs
- Drafts support — save without publishing

### 🤖 AI Chatbot (Free Model Integration)
- Floating chatbot icon visible on all pages
- Powered by a free AI model API (e.g., HuggingFace Inference API / Groq / OpenRouter)
- Context-aware: knows it's an automotive history assistant
- Conversation history maintained per session
- Smooth slide-in chat panel UI

### 🏠 Landing Page
- Hero section with featured/latest posts
- Category filters (Classic Cars, Racing, Electric, Motorsport, Brands, etc.)
- Search bar
- Newsletter signup section
- Trending tags cloud

### 📄 Individual Blog Page
- Full article view with header image
- Author info, publish date, read-time estimate
- Related articles section
- Comments section (UI ready)
- Social share buttons

### 🛠️ Blog Management (CRUD) Page
- Admin-style dashboard table of all posts
- Inline status badges (Published / Draft / Archived)
- Quick actions: Edit, Delete, Preview
- Rich text editor for creating/editing posts

---

## 🗂️ Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Landing Page | Home feed with featured blogs |
| `/blog/:id` | Blog Detail | Single article view |
| `/manage` | Blog CRUD Dashboard | Create, edit, delete posts |
| `/manage/new` | New Post Editor | Rich text blog creation |
| `/manage/edit/:id` | Edit Post | Pre-filled editor for existing post |

---

## 🧩 Components

- `AppComponent` — Root shell with router outlet
- `NavbarComponent` — Top navigation bar
- `HeroComponent` — Landing page hero
- `BlogCardComponent` — Reusable blog preview card
- `BlogListComponent` — Grid/list of blog cards
- `BlogDetailComponent` — Full article page
- `BlogEditorComponent` — Create/edit form
- `BlogTableComponent` — CRUD management table
- `ChatbotComponent` — Floating AI chat widget
- `FooterComponent` — Site footer

---

## 🗄️ Temporary In-Memory Database

During development, blog data is stored in an Angular service using a local array (in-memory). This acts as a mock database and is structured to be **easily swappable** with real HTTP API calls later.

```typescript
// blog.service.ts — mock data layer
// All methods return Observables (of(...)) to mirror future HTTP behavior
getBlogById(id: string): Observable<Blog>
getAllBlogs(): Observable<Blog[]>
createBlog(blog: Blog): Observable<Blog>
updateBlog(id: string, blog: Blog): Observable<Blog>
deleteBlog(id: string): Observable<void>
```

---

## 🎨 Design Theme

- **Aesthetic**: Editorial luxury meets industrial grit — like a premium automotive magazine
- **Colors**: Deep charcoal `#1a1a1a`, warm off-white `#f5f0e8`, racing red accent `#c0392b`, chrome silver `#9ca3af`
- **Typography**: Display font (Playfair Display / Bebas Neue) + body font (Crimson Pro / DM Sans)
- **Motifs**: Speed lines, tire track textures, vintage garage vibes, clean editorial grids
- **Animations**: Smooth page transitions, card hover lifts, chatbot slide-in

---

## 🔌 API-Ready Architecture

All service methods are written with `Observable<T>` return types and structured to swap `of(mockData)` with `this.http.get<T>(url)` in one line when the backend is ready.

```typescript
// Before (mock):
getAllBlogs(): Observable<Blog[]> {
  return of(this.blogs);
}

// After (real API):
getAllBlogs(): Observable<Blog[]> {
  return this.http.get<Blog[]>('/api/blogs');
}
```

---

## 🤖 Chatbot AI Model

Uses **OpenRouter** (free tier) or **HuggingFace Inference API** with a model like:
- `mistralai/Mistral-7B-Instruct` (via HuggingFace)
- `meta-llama/llama-3-8b-instruct` (via OpenRouter free)

System prompt: *"You are AutoBot, an expert automotive historian. Help users explore car history, iconic models, racing legends, and automotive milestones."*

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | yular 17+ (Standalone Components) |
| Styling | SCSS + CSS Variables |
| State | Angular Services + RxJS |
| Routing | Angular Router |
| AI Chatbot | HuggingFace / OpenRouter free API |
| Mock DB | In-memory Angular Service |
| Icons | Lucide / Angular Material Icons |
| Fonts | Google Fonts |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   └── blog.model.ts
│   │   └── services/
│   │       ├── blog.service.ts
│   │       └── chatbot.service.ts
│   ├── pages/
│   │   ├── landing/
│   │   ├── blog-detail/
│   │   └── blog-manage/
│   ├── components/
│   │   ├── navbar/
│   │   ├── blog-card/
│   │   ├── blog-editor/
│   │   ├── chatbot/
│   │   └── footer/
│   └── app.routes.ts
└── styles/
    ├── _variables.scss
    ├── _typography.scss
    └── global.scss
```


┌──────────────────┬─────────────────────────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────┐
  │      Layer       │                  File                   │                                           Purpose                                           │    ├──────────────────┼─────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────┤
  │ AiModelService   │ core/services/ai_model.service.ts       │ Calls HuggingFace Inference API (mistralai/Mistral-7B-Instruct-v0.1) — free tier, no API    │
  │                  │                                         │ key needed                                                                                  │
  ├──────────────────┼─────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────┤
  │ ChatbotService   │ core/services/chatbot.service.ts        │ Manages conversation history + delegates to AiModelService                                  │
  ├──────────────────┼─────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────┤
  │ ChatbotComponent │ components/chatbot/chatbot.component.ts │ UI — floating chat widget                                                                   │
  └──────────────────┴─────────────────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────┘

 What changed:                                                                                                                                         ai_model.service.ts now uses:
  - API: openrouter.ai/api/v1/chat/completions                                                                                                                    
  - Model: meta-llamallama-3-8b-instruct:free                                                                                                            
  - Auth: Authorization: Bearer sk-or-v1-... (your key)
  - Fallback: 3 static automotive messages if the API fails