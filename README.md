# 👨‍💻 TheMehti — Portfolio

My personal portfolio website, showcasing my services, skills and projects. Built with React, Vite and Supabase.

> 🚧 This project is under active development. More features are coming soon.

🔗 **[Live Demo](https://mehtiabdullahi.github.io/Portfolio/)**

![Portfolio](./public/image/readme/Portfolio.png)

## ✨ Features

- **Bilingual:** English and Persian, with RTL support
- **Authentication:** Sign up and log in with Supabase Auth
- **Projects:** Portfolio items loaded from a Supabase database
- **Animated UI:** Animated background, typing effects and smooth transitions
- **Help widget:** Quick answers to common questions
- **Hire Me page:** A dedicated page for work requests
- **Resume:** Download my resume as a PDF

> This project is still in progress. More features are coming soon.

## 🛠️ Tech Stack

| Area      | Tools                        |
| --------- | ---------------------------- |
| Core      | React 19, Vite, React Router |
| State     | Redux Toolkit                |
| Backend   | Supabase (Auth, Database)    |
| Animation | Framer Motion, TypeIt, OGL   |
| i18n      | i18next                      |

## 🚀 Getting Started

You need Node.js 20.19+ and a [Supabase](https://supabase.com) project with a `pw_portfolios` table.

```bash
git clone https://github.com/MehtiAbdullahi/Portfolio.git
cd Portfolio
npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

```bash
npm run dev
```

## 📬 Contact

**Mehti Abdullahi** — [@MehtiAbdullahi](https://github.com/MehtiAbdullahi)
