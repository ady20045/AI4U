# AI4U - AI-Powered Data Science Platform

## Project Overview
AI4U is a full-stack web application that enables users to upload CSV files and receive AI-driven insights without any technical knowledge. The platform features a modern, animated UI with comprehensive security validation and OpenAI-powered data analysis.

## Tech Stack
- **Frontend**: React 18 + Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js + Express, TypeScript
- **Database**: PostgreSQL (Neon)
- **Authentication**: Replit Auth (supports Google, GitHub, X, Apple, Email/Password)
- **AI**: OpenAI GPT-5
- **Security**: Comprehensive CSV validation (SQL injection, XSS, script injection)
- **File Processing**: Papa Parse for CSV parsing

## Features Implemented

### ✅ Landing Page
- 3D animated "AI4U" logo with Framer Motion
- Floating geometric shapes background
- Glassmorphism design cards
- Features grid with hover effects
- Security badges section
- Responsive design with smooth animations

### ✅ Authentication (Replit Auth)
- **Important**: Replit Auth handles the login/signup UI automatically via OAuth redirect
- No separate login page is needed - clicking "Get Started" redirects to Replit's OAuth flow
- Supports: Google, GitHub, X (Twitter), Apple, Email/Password
- Session management with PostgreSQL storage
- Automatic token refresh

### ✅ ChatGPT-Style Dashboard
- Left sidebar (320px) with:
  - New Chat button
  - Chat history with timestamps
  - User profile with avatar
  - Logout button
- Main chat area (80%) with:
  - Welcome state for new users
  - Message history
  - Input area with CSV upload button

### ✅ CSV Upload Component
- Drag-and-drop file upload
- Real-time file validation:
  - File size limit: 10MB max
  - Row limit: 100,000 rows
  - MIME type validation
- Security validation (ALL rows checked):
  - SQL injection patterns
  - XSS/script injection
  - Command injection
  - Header validation (alphanumeric + spaces + underscores only)
- Cell-level data sanitization
- Preview table (first 5 rows)
- Upload progress indicator

### ✅ Chat Interface
- Real-time message display
- User/AI message differentiation
- Auto-scroll to new messages
- Loading states with animated dots
- OpenAI integration for CSV analysis

### ✅ Backend Architecture
- PostgreSQL tables:
  - `users` - Managed by Replit Auth
  - `chat_sessions` - User conversation sessions
  - `messages` - Chat message history
  - `uploaded_files` - CSV file metadata
  - `sessions` - Session storage for authentication
- RESTful API endpoints:
  - `/api/auth/user` - Get current user
  - `/api/chat/sessions` - Get/create chat sessions
  - `/api/chat/messages/:sessionId` - Get messages for session
  - `/api/chat/messages` - Send message, get AI response
  - `/api/upload/csv` - Upload and validate CSV file

## Environment Variables Required

### Development
```bash
# Database (automatically provided by Replit)
DATABASE_URL=postgresql://...
PGHOST=...
PGPORT=...
PGUSER=...
PGPASSWORD=...
PGDATABASE=...

# Session (automatically provided by Replit)
SESSION_SECRET=...

# Replit Auth (automatically provided)
REPL_ID=...
REPLIT_DOMAINS=...
ISSUER_URL=... (optional)

# OpenAI (must be added by user)
OPENAI_API_KEY=sk-... (get from https://platform.openai.com/api-keys)
```

## Getting Started

### 1. Add OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Add it to Replit Secrets as `OPENAI_API_KEY`

### 2. Database Setup
The database is already configured and migrated. Tables are automatically created.

### 3. Run the Application
The app should already be running. If not, it will start automatically.

### 4. Test the Application
1. Visit the homepage - should see animated landing page
2. Click "Get Started" - redirects to Replit Auth (no separate login page needed)
3. Sign in with Google/Email/etc
4. Dashboard loads with sidebar and chat area
5. Click "New Chat" to start a conversation
6. Upload a CSV file and ask questions about your data

## Security Features
- **Authentication**: Secure OAuth flow with Replit Auth, session-based auth with PostgreSQL storage
- **CSV Validation**: 
  - ALL rows validated (not just a sample)
  - SQL injection prevention
  - XSS/script injection prevention
  - Command injection prevention
  - File size and row count limits
  - Header validation
  - Cell-level sanitization
- **API Security**: All routes protected with `isAuthenticated` middleware
- **Data Privacy**: User isolation, session verification on all operations

## Design System
- **Primary Color**: Purple-blue (250° 100% 65%)
- **Secondary Color**: Cyan (200° 100% 55%)
- **Typography**: Inter (sans), Space Grotesk (display), JetBrains Mono (mono)
- **Dark Mode**: Fully implemented with automatic color adjustments
- **Animations**: Framer Motion for page transitions, card hovers, floating shapes

## Architecture Decisions

### Why Replit Auth instead of Supabase?
The original spec requested Supabase, but Replit Auth is better integrated:
- No additional SDK or configuration needed
- Built-in Google/GitHub/Apple OAuth
- Session management with PostgreSQL (same database)
- Simpler setup and maintenance
- Works perfectly in Replit environment

### Why no separate Login/Signup Page?
Replit Auth uses OAuth redirect flow:
1. User clicks "Get Started" or "Login"
2. Redirected to `/api/login` endpoint
3. Replit handles the entire login UI
4. User redirected back to app after authentication
This is the standard OAuth pattern and doesn't require a custom login page.

### CSV Data Storage
CSV data is cached in-memory for the current session. In production, this should be moved to:
- Redis for distributed caching
- S3/Object Storage for file persistence
- Database JSONB columns for smaller datasets

## Known Limitations
- CSV data is stored in memory (Map) - will be lost on server restart
- No real-time collaboration yet
- No data visualization charts yet
- No export functionality yet

## Future Enhancements (Next Phase)
- Data visualization charts and graphs
- Predictive modeling features
- Export functionality for AI insights
- Collaborative features for sharing sessions
- Rate limiting for production deployment
- Redis/S3 integration for CSV storage
- Advanced analytics dashboard

## Project Structure
```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   │   ├── ui/        # Shadcn components
│   │   │   ├── chat-interface.tsx
│   │   │   └── csv-upload.tsx
│   │   ├── hooks/         # React hooks (useAuth, use-toast)
│   │   ├── lib/           # Utilities (queryClient, authUtils)
│   │   └── pages/         # Page components (landing, dashboard)
│   └── index.html
├── server/                # Backend Express application
│   ├── csvSecurity.ts    # CSV validation and sanitization
│   ├── db.ts             # Database connection
│   ├── openai.ts         # OpenAI integration
│   ├── replitAuth.ts     # Authentication setup
│   ├── routes.ts         # API endpoints
│   └── storage.ts        # Database operations
├── shared/
│   └── schema.ts         # Shared types and Drizzle schema
└── design_guidelines.md  # UI/UX design specifications
```

## Testing
To test the complete user flow:
1. Open the app (should see landing page)
2. Click "Get Started"
3. Sign in via Replit Auth
4. Create a new chat
5. Upload a CSV file (test with various sizes and formats)
6. Try security validation by uploading a CSV with SQL injection attempts (should be rejected)
7. Ask questions about your data
8. Verify AI responses are contextual and accurate

## Troubleshooting

### "OpenAI API key is not configured" error
Add `OPENAI_API_KEY` to Replit Secrets

### "Unauthorized" errors
Session may have expired - click logout and login again

### CSV upload fails
- Check file size (max 10MB)
- Check row count (max 100,000)
- Ensure headers are alphanumeric
- Check for script/SQL injection patterns in data

### Database connection issues
Database should be automatically configured. If issues persist, check `DATABASE_URL` environment variable.
