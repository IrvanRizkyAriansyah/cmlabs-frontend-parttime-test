# 🍽️ Meal App - Next.js

Meal App is a frontend web application built with **Next.js** to display and manage meals and ingredients data. This project follows the **Atomic Design** methodology to ensure scalability, maintainability, and clean component structure.

---

## 🌐 Live Demo

👉 https://cmlabs-frontend-parttime-test-azure.vercel.app/

---

## 🚀 Tech Stack

* **Next.js** (App Router)
* **React.js**
* **TypeScript**
* **Tailwind CSS**
* **Fetch API / Axios**

---

## 📁 Project Structure

```bash
├── app/
│   ├── ingredients/       # Ingredients pages
│   ├── meal/              # Meal pages
│   ├── favicon.ico
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
│
├── components/
│   ├── atoms/             # Small reusable components (Button, Input)
│   ├── molecules/         # Combination of atoms (SearchBar, FormGroup)
│   └── organisms/         # Complex UI sections (CardList, Navbar)
│
├── hooks/                 # Custom React hooks
├── providers/             # Context providers
├── services/              # API services / data fetching logic
├── public/                # Static assets
├── node_modules/
└── ...
```

---

## 🧩 Atomic Design Concept

* **Atoms** → Basic UI elements (Button, Input)
* **Molecules** → Group of atoms (SearchBar, Form)
* **Organisms** → Complex components (Navbar, Sections, Lists)

---

## ⚙️ Installation

Make sure you have installed:

* Node.js (>= 18)
* npm / yarn / pnpm

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/meal-app.git
cd meal-app
```

### 2. Install Dependencies

Using npm:

```bash
npm install
```

Or yarn:

```bash
yarn install
```

Or pnpm:

```bash
pnpm install
```

---

## ▶️ Running the App

### Development Mode

```bash
npm run dev
```

App will run on:

```bash
http://localhost:3000
```

---

### Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

---

## ✨ Features

* Meal list display
* Meal detail page
* Ingredients list
* Search & filtering
* Responsive UI design

---

## 📌 Best Practices

* Keep API logic inside `services/`
* Use `hooks/` for reusable logic
* Follow Atomic Design structure
* Use TypeScript for better type safety

---

## 👨‍💻 Author

* Irvan Rizky Ariansyah

