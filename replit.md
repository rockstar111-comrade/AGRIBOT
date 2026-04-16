# AgriBot - Smart AI-Driven Agriculture Chatbot

## Overview

AgriBot is a full-stack web application that provides AI-powered agricultural assistance to farmers. The platform enables users to get farming advice through text and voice chat, detect crop diseases by uploading images, and receive responses in multiple languages (English, Hindi, Telugu). The system uses OpenAI's GPT models for intelligent responses and image analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom earthy green theme (agriculture-focused color palette)
- **Animations**: Framer Motion for page transitions and UI interactions
- **File Uploads**: react-dropzone for drag-and-drop disease image uploads
- **Voice Features**: Native browser APIs (SpeechRecognition, SpeechSynthesis) for voice input/output

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful API with typed routes defined in `shared/routes.ts`
- **Authentication**: Passport.js with local strategy, session-based auth using express-session
- **Password Security**: scrypt hashing with random salts
- **Session Storage**: PostgreSQL-backed sessions via connect-pg-simple

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Tables**:
  - `users`: User accounts with username/password
  - `chat_history`: Stores user messages and AI responses with language preference
  - `disease_detections`: Stores uploaded images, detected diseases, confidence scores, and treatments

### AI Integration
- **Provider**: OpenAI API (via Replit AI Integrations)
- **Chat Model**: GPT-4o for multilingual agricultural advice
- **Image Analysis**: Used for crop disease detection from uploaded photos
- **Batch Processing**: Utility module for rate-limited concurrent API calls (`server/replit_integrations/batch/`)

### Key Design Patterns
- **Shared Types**: Schema and route definitions in `shared/` directory are used by both frontend and backend
- **Protected Routes**: Client-side route protection via `ProtectedRoute` component
- **Storage Abstraction**: `IStorage` interface in `server/storage.ts` allows for different storage implementations
- **Build Process**: Custom build script bundles server dependencies to reduce cold start times

## External Dependencies

### APIs and Services
- **OpenAI API**: Powers the AI chatbot and disease detection analysis
  - Environment variables: `AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL`
- **PostgreSQL Database**: Primary data store
  - Environment variable: `DATABASE_URL`

### Key NPM Packages
- **Frontend**: React, TanStack Query, Wouter, Framer Motion, react-dropzone, shadcn/ui components
- **Backend**: Express, Passport, Drizzle ORM, OpenAI SDK
- **Shared**: Zod for validation, drizzle-zod for schema-to-validator conversion

### Browser APIs Used
- **SpeechRecognition**: Voice input for hands-free chat
- **SpeechSynthesis**: Text-to-speech for AI responses (supports Hindi and Telugu voices)

### Session Configuration
- Session secret via `SESSION_SECRET` environment variable (defaults to dev key if not set)
- Production mode enables trust proxy for secure cookies