# TEKO Personal Transportation Vehicle Website

## Overview

This is a corporate SEO-optimized website for TEKO Personal Transportation Vehicle (tekoptv.com), built as a React-based single-page application with Express.js backend. The site serves as a "coming soon" landing page for TEKO PTV products while providing comprehensive policy documentation and maintaining strong SEO presence for personal transportation vehicle-related keywords.

The application follows a modern full-stack architecture with TypeScript throughout, focusing on performance, SEO optimization, and mobile-first responsive design. The site includes 12 policy pages covering general policies, service policies, content policies, and work policies, all designed to establish corporate credibility and legal compliance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development/build tooling
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for TEKO brand colors
- **State Management**: TanStack React Query for server state management
- **SEO**: Custom SEOHead component for dynamic meta tag management

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Storage**: In-memory storage with interface for future database integration
- **Session Management**: Prepared for connect-pg-simple PostgreSQL sessions
- **Development**: Hot module replacement via Vite integration

### Component Design Patterns
- **Layout System**: Centralized Layout component with Navigation and Footer
- **Page Structure**: Consistent breadcrumb navigation and SEO metadata
- **UI Consistency**: Shadcn/ui design system with custom TEKO branding
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Typography**: Inter font family for modern, professional appearance

### Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Basic user management schema (users table with id, username, password)
- **Migrations**: Drizzle-kit for schema migrations in `/migrations` directory
- **Connection**: Neon Database serverless PostgreSQL configured via DATABASE_URL

### SEO Implementation
- **Meta Management**: Dynamic title, description, and keyword optimization
- **Structured Markup**: Open Graph protocol implementation
- **Target Keywords**: "TEKO Personal Transportation Vehicle", "TEKO", "Personal Transportation Vehicles"
- **Page Structure**: Semantic HTML with proper heading hierarchy
- **Performance**: Optimized loading with lazy loading and code splitting

### Content Management
- **Policy Pages**: 12 comprehensive policy documents covering legal and operational aspects
- **Contact Integration**: Phone number (1-844-847-9438) prominently featured with tel: links
- **External CTA**: Primary call-to-action directing to external personal transportation vehicle site
- **Brand Consistency**: TEKO PTV branding throughout with custom gradient styling

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **Build Tools**: Vite for development server and build process, TypeScript compiler
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer for responsive styling

### UI Component Libraries
- **Design System**: Radix UI primitives for accessible component foundation
- **Component Library**: Shadcn/ui for pre-built component implementations
- **Icons**: Lucide React for consistent iconography
- **Utilities**: Class Variance Authority (CVA) for component variants, clsx for conditional classes

### Backend Dependencies
- **Server Framework**: Express.js for HTTP server and API routes
- **Database**: Drizzle ORM for PostgreSQL integration, Neon Database serverless connector
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Development**: tsx for TypeScript execution, ESBuild for production builds

### Development Tools
- **Type Safety**: TypeScript with strict configuration across client/server/shared code
- **Code Quality**: ESLint configuration, Prettier formatting
- **Build System**: Vite with React plugin, TypeScript compilation
- **Deployment**: ESBuild bundling for production server builds

### Third-Party Integrations
- **Database Provider**: Neon Database serverless PostgreSQL hosting
- **Font Loading**: Google Fonts (Inter) with preconnect optimization
- **Development Environment**: Replit-specific tooling and error handling
- **Phone System**: Tel protocol links for direct calling integration (1-844-847-9438)