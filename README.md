# AIseo - AI-Powered E-Commerce Content Generator

> **Demo projekt** / **Demo project** — Ukazka AI generatoru e-commerce obsahu. A showcase of an AI-powered e-commerce content generator.

🇨🇿 [Cestina](#-ceska-verze) | 🇬🇧 [English](#-english-version)

![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Express](https://img.shields.io/badge/Express-4.21-lightgrey)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-demo-orange)

![AIseo UI](screenshots/form.png)

---

## 🇨🇿 Ceska verze

### O projektu

AIseo je **demo aplikace**, ktera ukazuje, jak propojit Node.js backend s AI modely pro automaticke generovani SEO obsahu e-shopu. Aplikace vyuziva free AI modely pres OpenRouter.

> Toto je ukazkovy projekt pro demonstraci architektury a AI integrace — neni urcen pro produkcni nasazeni.

### Funkce

- **AI generovani obsahu** — Automaticky vytvori titulek, popis, SEO klicova slova a meta popis produktu
- **Free AI modely** — Vyuziva OpenRouter s free modely (Llama, Gemma, Qwen a dalsi)
- **Vyber modelu** — Zvolte si AI model z live aktualizovaneho dropdownu
- **Hromadne zpracovani CSV** — Nahrajte CSV soubor a vygenerujte obsah pro vice produktu najednou
- **Validace vstupu** — Zod validace na vsech endpointech
- **Moderni UI** — Responzivni glassmorphism design s dark tematem
- **Kopirovani do schranky** — Jednim klikem zkopirujete veskery vygenerovany obsah
- **Vice jazyku** — Podpora cestiny, anglictiny, slovenstiny a nemciny

### Technologie

| Vrstva | Technologie |
|--------|-------------|
| Runtime | Node.js + TypeScript |
| Framework | Express |
| AI Provider | OpenRouter (OpenAI-kompatibilni API) |
| Validace | Zod |
| CSV | csv-parse |
| Architektura | Modulove usporadani dle funkci |

### Struktura projektu

```
src/
├── clients/
│   └── openai.client.ts        # OpenRouter AI klient s obsluhou chyb
├── core/
│   ├── config/
│   │   └── env.config.ts       # Konfigurace prostredi (Zod validace)
│   ├── errors/
│   │   └── app-error.ts        # Vlastni chybove tridy
│   ├── middleware/
│   │   ├── error.middleware.ts  # Globalni error handler
│   │   └── validate.ts         # Validacni middleware
│   └── types/
│       └── index.ts            # Sdilene TypeScript rozhrani
├── modules/
│   ├── product/                # Modul pro generovani obsahu produktu
│   └── bulk/                   # Modul pro hromadne CSV zpracovani
├── public/
│   └── index.html              # Frontend UI
├── app.ts                      # Express aplikace
└── server.ts                   # Vstupni bod serveru
```

### Spusteni

#### Pozadavky

- [Node.js](https://nodejs.org/) v18+
- [OpenRouter](https://openrouter.ai/) ucet (zdarma)

#### Instalace

```bash
git clone https://github.com/Dominik-G-js/Seo.git
cd Seo
npm install
```

#### Konfigurace

```bash
cp .env.example .env
```

Upravte `.env` a vlozte svuj OpenRouter API klic:

```env
OPENROUTER_API_KEY=sk-or-v1-vas-skutecny-klic
```

Ziskejte zdarma API klic na [openrouter.ai/keys](https://openrouter.ai/keys).

#### Spusteni

```bash
# Vyvoj (s hot-reload)
npm run dev

# Produkce
npm run build
npm start
```

Otevrete **http://localhost:3000** v prohlizeci.

### API Endpointy

| Metoda | Endpoint | Popis |
|--------|----------|-------|
| `POST` | `/api/product/generate` | Generovani obsahu pro jeden produkt |
| `POST` | `/api/bulk/upload` | Hromadne zpracovani CSV souboru |
| `GET` | `/api/models` | Seznam dostupnych free modelu |
| `GET` | `/health` | Kontrola stavu serveru |

### Promenne prostredi

| Promenna | Vychozi | Popis |
|----------|---------|-------|
| `OPENROUTER_API_KEY` | — | **Povinne.** Vas OpenRouter API klic |
| `PORT` | `3000` | Port serveru |
| `AI_MODEL` | `meta-llama/llama-4-maverick:free` | Vychozi AI model |
| `AI_TIMEOUT_MS` | `30000` | Timeout requestu v ms |

---

## 🇬🇧 English Version

### About

AIseo is a **demo application** showcasing how to connect a Node.js backend with AI models to automatically generate SEO content for e-commerce products. The app uses free AI models via OpenRouter.

> This is a demo project to demonstrate architecture and AI integration — not intended for production use.

### Features

- **AI Content Generation** — Automatically generates product titles, descriptions, SEO keywords, and meta descriptions
- **Free AI Models** — Uses OpenRouter with free models (Llama, Gemma, Qwen, and more)
- **Model Selector** — Pick any free model from a live-updated dropdown
- **Bulk CSV Processing** — Upload a CSV file and generate content for multiple products at once
- **Input Validation** — Zod-based schema validation on all endpoints
- **Modern UI** — Responsive glassmorphism design with dark theme
- **Copy to Clipboard** — One-click copy of all generated content
- **Multi-language** — Supports Czech, English, Slovak, and German output

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js + TypeScript |
| Framework | Express |
| AI Provider | OpenRouter (OpenAI-compatible API) |
| Validation | Zod |
| CSV Parsing | csv-parse |
| Architecture | Feature-based modular |

### Project Structure

```
src/
├── clients/
│   └── openai.client.ts        # OpenRouter AI client with error handling
├── core/
│   ├── config/
│   │   └── env.config.ts       # Environment config with Zod validation
│   ├── errors/
│   │   └── app-error.ts        # Custom error classes
│   ├── middleware/
│   │   ├── error.middleware.ts  # Global error handler
│   │   └── validate.ts         # Request validation middleware
│   └── types/
│       └── index.ts            # Shared TypeScript interfaces
├── modules/
│   ├── product/                # Product content generation module
│   └── bulk/                   # Bulk CSV processing module
├── public/
│   └── index.html              # Frontend UI
├── app.ts                      # Express app setup
└── server.ts                   # Server entry point
```

### Getting Started

#### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [OpenRouter](https://openrouter.ai/) account (free)

#### Installation

```bash
git clone https://github.com/Dominik-G-js/Seo.git
cd Seo
npm install
```

#### Configuration

```bash
cp .env.example .env
```

Edit `.env` and add your OpenRouter API key:

```env
OPENROUTER_API_KEY=sk-or-v1-your-actual-key
```

Get your free API key at [openrouter.ai/keys](https://openrouter.ai/keys).

#### Run

```bash
# Development (hot-reload)
npm run dev

# Production
npm run build
npm start
```

Open **http://localhost:3000** in your browser.

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/product/generate` | Generate content for a single product |
| `POST` | `/api/bulk/upload` | Bulk process a CSV file |
| `GET` | `/api/models` | List available free models |
| `GET` | `/health` | Server health check |

#### Example Request

```http
POST /api/product/generate
Content-Type: application/json

{
  "name": "Wireless Headphones ProMax",
  "category": "Electronics",
  "features": ["ANC", "40h battery", "Bluetooth 5.3"],
  "model": "google/gemma-3-27b-it:free",
  "tone": "professional",
  "language": "english"
}
```

#### Example Response

```json
{
  "success": true,
  "data": {
    "title": "Wireless Headphones ProMax | Premium Sound Experience",
    "description": "Experience crystal-clear audio with...",
    "seoKeywords": ["wireless headphones", "ANC headphones", "bluetooth headphones"],
    "metaDescription": "Shop Wireless Headphones ProMax with ANC, 40h battery..."
  }
}
```

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `OPENROUTER_API_KEY` | — | **Required.** Your OpenRouter API key |
| `PORT` | `3000` | Server port |
| `AI_MODEL` | `meta-llama/llama-4-maverick:free` | Default AI model |
| `AI_TIMEOUT_MS` | `30000` | Request timeout in ms |

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot-reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run production build |
| `npm run typecheck` | Type-check without emitting |

---

## License

MIT
