# Portfolio Demo

A modern, customizable portfolio website built with Next.js, TypeScript, and Tailwind CSS. Easily showcase your projects, blog posts, and personal information.

## Features
- Next.js 14 app directory
- TypeScript support
- Tailwind CSS styling
- Modular components
- Blog, Projects, About, and Contact pages
- Responsive and accessible design

## Getting Started

### 1. Clone the Repository
```sh
git clone https://github.com/mihf05/Portfolio-demo.git
cd Portfolio-demo
```

### 2. Install Dependencies
#### Using npm
```sh
npm install
```
#### Using bun
```sh
bun install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory. Example:

```env
SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_SECURE=your_smtp_secure_setting
SMTP_USER=your_smtp_user
SMTP_PASSWORD=your_smtp_password
```

> **Note:** Check your codebase for any required environment variables and update `.env.local` accordingly.

### 4. Run the Development Server
#### Using npm
```sh
npm run dev
```
#### Using bun
```sh
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your site.

### 5. Build for Production
#### Using npm
```sh
npm run build
npm start
```
#### Using bun
```sh
bun run build
bun run start
```

## Customization
- Update your personal info, projects, and blog posts in `lib/data.ts`.
- Add or edit components in the `components/` directory.
- Customize styles in `app/globals.css` or `styles/globals.css`.

## Folder Structure
- `app/` — Next.js app directory (pages, layouts, API routes)
- `components/` — Reusable UI components
- `lib/` — Data and utility functions
- `public/` — Static assets (images, icons)
- `styles/` — Global styles

