# Overview

This is a web-based spreadsheet application built with React and Express that provides Excel-like functionality for creating, editing, and sharing spreadsheets. The application allows users to create spreadsheets with auto-adjusting columns, keyboard navigation, and shareable URLs. Each spreadsheet is identified by a unique token for easy access and collaboration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a component-based architecture. The application uses Vite as the build tool and module bundler, providing fast development and optimized production builds.

### Key Frontend Components
- **SpreadsheetApp**: Main application component that manages state and API interactions
- **SpreadsheetGrid**: Renders the spreadsheet interface with cells, headers, and navigation
- **SpreadsheetCell**: Individual cell component with editing capabilities and validation
- **SpreadsheetToolbar**: Provides title editing, save functionality, and share options

### UI Framework
The application uses a hybrid approach combining shadcn/ui components (built on Radix UI primitives) with Bootstrap 5 for the spreadsheet-specific interface. This design choice provides:
- Accessible, unstyled components from Radix UI for complex interactions
- Bootstrap's utility classes for rapid spreadsheet layout development
- Custom Tailwind CSS configuration for consistent theming

### State Management
- Local React state for spreadsheet data and UI interactions
- TanStack Query for server state management and caching
- Wouter for client-side routing

## Backend Architecture
The backend follows a RESTful API design using Express.js with TypeScript. The architecture emphasizes simplicity and performance for spreadsheet operations.

### API Structure
- **POST /api/spreadsheets**: Create new spreadsheet with unique token
- **GET /api/spreadsheets/:token**: Retrieve spreadsheet by token
- **PUT /api/spreadsheets/:token**: Update existing spreadsheet

### Data Storage
The application implements a flexible storage abstraction with two layers:
- **IStorage Interface**: Defines storage operations (get, create, update)
- **MemStorage Implementation**: In-memory storage for development and testing
- **Database Ready**: Architecture supports PostgreSQL through Drizzle ORM

### Data Models
Spreadsheet data is structured as:
- Unique token-based identification system
- JSON-based cell storage for flexibility
- Column/row addressing using Excel-style notation (A1, B2, etc.)
- Cell validation ensuring alphanumeric content only

## Performance Considerations
- **Auto-sizing Columns**: Dynamic column width calculation based on content
- **Keyboard Navigation**: Full keyboard support for spreadsheet interactions
- **Efficient Rendering**: Component-level optimization for large datasets
- **Minimal Bundle Size**: Tree-shaking and code splitting for fast loading

## Security & Validation
- Input validation using Zod schemas for type safety
- Cell content restricted to alphanumeric characters and spaces
- Token-based access control for spreadsheet sharing
- CORS and security headers configured for production deployment

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with hooks and modern patterns
- **Express.js**: Backend web framework for Node.js
- **TypeScript**: Type-safe development across frontend and backend
- **Vite**: Fast build tool and development server

## Database & ORM
- **Drizzle ORM**: Type-safe SQL query builder and schema management
- **PostgreSQL**: Primary database (configured but using in-memory storage currently)
- **Neon Database Serverless**: Cloud PostgreSQL provider integration

## UI Component Libraries
- **Radix UI**: Unstyled, accessible component primitives
- **shadcn/ui**: Pre-styled components built on Radix UI
- **Bootstrap 5**: CSS framework for spreadsheet-specific layouts
- **Tailwind CSS**: Utility-first CSS framework for custom styling
- **Lucide React**: Icon library for consistent iconography

## Form Management & Validation
- **React Hook Form**: Performant form handling with minimal re-renders
- **Zod**: Schema validation for runtime type checking
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## State Management & Data Fetching
- **TanStack React Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing

## Development & Build Tools
- **tsx**: TypeScript execution environment for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Autoprefixer**: CSS vendor prefix automation

## Additional Utilities
- **clsx & class-variance-authority**: Conditional CSS class management
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation for various purposes