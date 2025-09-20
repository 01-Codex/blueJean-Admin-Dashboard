
# Project
This project is inspired by the course Mastering NextJS with Interview Questions and E-commerce Project By : INIT Tech Labs.

# BlueJean Admin Panel

[![Live Demo](https://img.shields.io/badge/demo-live-blue)](https://blue-jean-store-admin.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Tech Stack](https://img.shields.io/badge/stack-Next.js%20%7C%20Prisma-%7C%20Tailwind-blue)](https://nextjs.org/)

---

## 🛠 Overview

The **BlueJean Admin Panel** is the back-office of the BlueJean e-commerce project.
It allows administrators to:

- Manage products (add / edit / delete)
- Manage product types / categories
- Manage invoices
- View and manage orders
- Handle user accounts (if needed)
- View dashboards / stats

---

## 📦 Tech Stack & Architecture

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Database**: Prisma + SQLite (or whatever you have configured)
- **API / Server Side**: Next.js Server Components, Routes, etc.
- **Hosting / Deployment**: Vercel

---

## 🖼 Screenshots

> *(Add screenshots of the dashboard, product management page, orders page, etc.)*

![Admin Dashboard](docs/screenshots/dashboard.png)
![Manage Products](docs/screenshots/products.png)
![Invoice Detail](docs/screenshots/invoices.png)

---

## 🚀 Getting Started

Clone and run locally:

```bash
git clone https://github.com/01-Codex/blueJean-Store-Admin.git
cd blueJean-Store-Admin

npm install
npm install prisma
npx prisma init --datasource-provider sqlite

npx prisma migrate dev

npm run dev
```