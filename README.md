# 🍋 Little Lemon Restaurant

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Jest](https://img.shields.io/badge/Jest-30-C21325?logo=jest)](https://jestjs.io/)

> A modern, responsive website for the fictional **Little Lemon** restaurant, built with hexagonal architecture and industry best practices.

---

## ✨ Features

- 🏠 **Homepage** — Restaurant showcase with daily specials and customer testimonials
- 📖 **Interactive Menu** — Browse our Mediterranean specialties
- 📅 **Online Booking** — Reserve a table with real-time available time slots via API
- 🔐 **Authentication** — Secure login system with form validation
- 📱 **Responsive Design** — Optimized experience across mobile, tablet, and desktop
- ♿ **Accessibility** — Compliant with web accessibility standards

---

## 🏗️ Architecture

This project follows **Hexagonal Architecture** (Clean Architecture) for a clear separation of concerns:

```
src/features/[feature]/
├── domain/          # Entities and business rules
├── application/     # Use cases
├── infrastructure/  # Adapters (API, storage)
├── ui/              # React components and hooks
└── __tests__/       # Unit and integration tests
```

---

## 📋 Prerequisites

Before getting started, make sure you have installed:

- **Node.js** `>= 18.17.0` — [Download Node.js](https://nodejs.org/)
- **npm** `>= 9.0.0` (included with Node.js) or **pnpm** / **yarn** / **bun**
- **Git** — [Download Git](https://git-scm.com/)

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/little-lemon-restaurant.git
cd little-lemon-restaurant
```

### 2. Install dependencies

```bash
# With npm
npm install

# Or with pnpm
pnpm install

# Or with yarn
yarn install

# Or with bun
bun install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot-reload |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Analyze code with ESLint |
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |

---

## 📁 Project Structure

```
little-lemon-restaurant/
├── public/                    # Static files (images, icons)
│   └── images/                # Restaurant graphic assets
├── src/
│   ├── app/                   # Next.js routes (App Router)
│   │   ├── (auth)/login/      # Login page
│   │   ├── about/             # About page
│   │   ├── booking/           # Booking page
│   │   ├── contact/           # Contact page
│   │   └── menu/              # Menu page
│   ├── components/ui/         # Reusable UI components (Shadcn)
│   ├── features/              # Feature modules
│   │   ├── auth/              # Authentication
│   │   ├── booking/           # Reservations
│   │   ├── menu/              # Restaurant menu
│   │   ├── reviews/           # Customer reviews
│   │   └── specials/          # Daily specials
│   ├── lib/                   # Shared utilities
│   └── shared/                # Shared components (Header, Footer)
├── jest.config.js             # Jest configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

---

## 🛠️ Tech Stack

### Frontend
- **[Next.js 16](https://nextjs.org/)** — React framework with App Router
- **[React 19](https://react.dev/)** — UI library
- **[TypeScript 5](https://www.typescriptlang.org/)** — Static typing
- **[Tailwind CSS 4](https://tailwindcss.com/)** — Utility-first CSS framework

### UI Components
- **[Shadcn/ui](https://ui.shadcn.com/)** — Accessible and customizable components
- **[Radix UI](https://www.radix-ui.com/)** — Headless UI primitives
- **[Lucide React](https://lucide.dev/)** — Modern icons

### Forms & Validation
- **[React Hook Form](https://react-hook-form.com/)** — Performant form management
- **[Zod](https://zod.dev/)** / **[Yup](https://github.com/jquense/yup)** — Schema validation

### Testing
- **[Jest 30](https://jestjs.io/)** — Testing framework
- **[React Testing Library](https://testing-library.com/react)** — User-centric testing

---

## 🧪 Testing

Run tests to verify the application works correctly:

```bash
# Run all tests
npm run test

# Interactive mode (watch)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Test coverage includes:
- ✅ Use cases
- ✅ Form validation
- ✅ UI components
- ✅ Feature integration

---

## 🌐 Deployment

### Vercel (Recommended)

The easiest way to deploy this application is with [Vercel](https://vercel.com/):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/little-lemon-restaurant)

### Manual Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. **Fork** the project
2. Create your branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add: AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a **Pull Request**

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

For questions or suggestions, feel free to open an [issue](https://github.com/your-username/little-lemon-restaurant/issues).

---

<p align="center">
  Made with ❤️ and 🍋 by the Little Lemon Team
</p>
