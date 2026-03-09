# Rabwet Amman Website

A modern, enterprise-grade website and content management system built for Rabwet Amman. This project is powered by [Next.js App Router](https://nextjs.org) and [Payload CMS](https://payloadcms.com/), offering a fully-featured backend, an intuitive admin panel, and a beautifully designed front-end.

## Core Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org) (App Router)
- **CMS / Backend**: [Payload CMS 3](https://payloadcms.com)
- **Database**: MongoDB (via `@payloadcms/db-mongodb`)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) / [Radix UI](https://www.radix-ui.com/)
- **Forms**: [React Hook Form](https://react-hook-form.com)
- **Language**: [TypeScript](https://www.typescriptlang.org)

## Features

- **Robust Content Management**: Intuitive and powerful admin panel provided by Payload CMS.
- **Dynamic Layout Builder**: Create unique page layouts using drag-and-drop building blocks.
- **Draft & Live Previews**: Write, edit, and preview content natively before publishing.
- **Advanced SEO & Search**: Built-in SEO management and SSR-driven search capabilities.
- **On-demand Revalidation**: Instant front-end updates triggered by CMS content changes.
- **Authentication & Access Control**: Secure user authentication with fine-grained role-based access.
- **High Performance**: Statically generated and optimally cached Next.js front-end.
- **Fully Responsive**: Professionally designed, mobile-friendly interface featuring dark mode support.

## Getting Started

Follow these steps to spin up the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.20.2+ or v20.9.0+)
- [pnpm](https://pnpm.io/) (v9 or v10 recommended)
- A running instance of MongoDB or a MongoDB connection string.

### Local Development

1. **Clone the repository** (if you haven't already):

   ```bash
   git clone <repository-url>
   cd rabwet-amman
   ```

2. **Configure Environment Variables**:
   Copy the example environment variables file and update it with your actual credentials (e.g., MongoDB URI, Payload Secret, etc.).

   ```bash
   cp .env.example .env
   ```

3. **Install Dependencies**:

   ```bash
   pnpm install
   ```

4. **Start the Development Server**:

   ```bash
   pnpm dev
   ```

5. **Access the Application**:
   - **Frontend Site**: Open [http://localhost:3000](http://localhost:3000)
   - **Admin Panel**: Navigate to `http://localhost:3000/admin` and follow the on-screen instructions to create your first administrative user.

## Project Structure

- `/src/app` - Contains the Next.js App Router structure, including the `/(frontend)` layout and pages.
- `/src/components` - Reusable UI components built with React and Tailwind CSS.
- `/src/payload` - (Or corresponding Payload config file location) Contains Payload initialization, collections, and globals configurations.
- `package.json` - Project dependencies and scripts.

## Useful Scripts

- `pnpm dev` - Starts the development server for both Next.js and Payload.
- `pnpm build` - Builds the application for production.
- `pnpm start` - Runs the production build.
- `pnpm lint` - Evaluates code quality using Next.js ESLint configuration.
- `pnpm generate:types` - Generates TypeScript interfaces based on Payload collections.

## Deployment

This platform is ready to be deployed to modern hosting providers such as Vercel, DigitalOcean, or standard VPS environments via Docker.

1. Ensure all environment variables are securely set in your target environment.
2. Build the application (`pnpm build`).
3. Start the node server (`pnpm start`).

For detailed documentation, refer to the [Payload CMS Deployment Docs](https://payloadcms.com/docs/production/deployment) and [Next.js Deployment Docs](https://nextjs.org/docs/app/building-your-application/deploying).
