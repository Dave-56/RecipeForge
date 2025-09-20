# AI Bible Study Partner

## Overview

A clean, Notion-inspired Bible study web application that enables users to read scripture and engage with AI-powered explanations. Users can select verses to trigger automatic AI explanations, ask follow-up questions in a chat interface, and convert conversations into saved notes. The app features a minimalist design with a focus on readability and seamless content consumption.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite for build tooling
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Zustand with persistence for global application state
- **Data Fetching**: TanStack Query for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design tokens following Notion-like aesthetics

### Design System
- **Typography**: Inter for UI elements, Crimson Text (serif) for scripture text
- **Color Palette**: Light/dark mode support with neutral tones, inspired by Notion's clean interface
- **Layout**: Two-panel design (50/50 split on desktop, stacked on mobile)
- **Spacing**: Consistent Tailwind spacing units (2, 4, 6, 8) for visual hierarchy

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **API**: RESTful endpoints for notes and study sessions management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple

### Data Models
- **Notes**: User-saved summaries with title, reference, body content, and timestamps
- **Study Sessions**: Chat threads with verse selections, conversation history, and metadata
- **Verses**: Scripture text with book, chapter, and verse number structure
- **Selections**: User-selected verse ranges for study purposes

### Key Features
- **Scripture Reader**: Interactive verse selection with visual feedback
- **AI Study Panel**: Auto-triggered explanations and follow-up Q&A interface
- **Note Management**: Convert chat sessions to structured notes with CRUD operations
- **Navigation**: Book/chapter selection with breadcrumb navigation
- **Responsive Design**: Mobile-first approach with desktop enhancements

### Mock Data Strategy
- Bible text fixtures for development and testing
- Simulated AI responses with realistic explanation content
- Local storage fallback for client-side development

## External Dependencies

### Database
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management
- **PostgreSQL**: Primary data storage for notes and study sessions

### UI Libraries
- **Radix UI**: Accessible component primitives for complex UI patterns
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component

### Development Tools
- **TypeScript**: Type safety across frontend and backend
- **Vite**: Fast development server and build tool
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

### Fonts
- **Google Fonts**: Inter and Crimson Text for typography hierarchy
- **Font Loading**: Preconnected font loading for performance optimization

### Session Management
- **Express Session**: Server-side session handling
- **connect-pg-simple**: PostgreSQL session store integration

### Form Handling
- **React Hook Form**: Form state management and validation
- **Hookform Resolvers**: Integration with validation libraries
- **Zod**: Runtime type validation and schema definition