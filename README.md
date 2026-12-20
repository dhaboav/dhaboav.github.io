# 🚀 My Portfolio Website

A modern, responsive personal portfolio built with **React**, **TypeScript**, and **Tailwind CSS**.
Hosted on **GitHub Pages**.

![UI Showcase](public/ui-showcase.avif)

## ✨ Featuresp

- **Responsive Design**: Optimized for desktop, tablet, and mobile.
- **Modern UI**: Clean, scalable interface with smooth transitions.
- **Portfolio Sections**: About, Experience, Projects, Blog, and Contact.
- **Markdown Blog**: Easy-to-manage content system with markdown.
- **Multi-Language Support**: Built-in localization architecture.
- **Dev Containers**: Pre-configured containerized development environment.

## 🏗 Architecture

```bash
src/
├── app/      # Application setup & providers
├── modules/  # Feature domains (UI components, pages, & local logic per feature)
└── shared/   # Global resources (Universal UI components, data, i18n, & global utilities)
```

## 🚀 Getting Started

#### Option A: Dev Containers (Recommended)

If you use VS Code with the **Dev Containers** extension:

1. Open the repository in VS Code.
2. Press `Ctrl/Cmd + Shift + P` and select **Dev Containers: Reopen in Container**.

#### Option B: Local Environment

```bash
git clone https://github.com/dhaboav/dhaboav.github.io.git
cd dhaboav.github.io
pnpm install
pnpm dev
```

#### Option C: Docker (Production)

Build the production image:

```bash
docker build -t portfolio .
```

Run the container:

```bash
docker run -d --name portfolio -p 5173:80 --restart unless-stopped portfolio
```

> **Note:** All options use port 5173. Run only one option at a time to avoid port conflicts.

## 📦 Build & Deploy

```bash
pnpm build    # Production build
pnpm preview  # Local preview
pnpm deploy   # Deploy to GitHub Pages
```

## ✏️ Customization

- `.devcontainer/` → Contains development container configuration.
- `resources/` → Centralizes application resources, including assets, blog content, data, metadata,
  and UI translations.

> Restart the development server if changes do not reflect automatically.

## 📄 License

MIT License. Contributions, issues, and feature requests are welcome!
