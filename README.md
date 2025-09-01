# Wingfit Next.js Clone

A modern, full-stack fitness application built with Next.js 14, featuring workout planning, personal record tracking, and smartwatch data integration.

## 🚀 Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and TailwindCSS
- **Beautiful UI**: Styled with shadcn/ui components for a consistent, professional look
- **Authentication**: Secure user authentication with NextAuth.js
- **Database**: Vercel Postgres with Drizzle ORM for type-safe database operations
- **File Storage**: Vercel Blob Storage for image uploads
- **State Management**: Zustand for efficient client-side state management
- **Responsive Design**: Mobile-first approach with TailwindCSS

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Lucide React** - Beautiful & consistent icon toolkit

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **NextAuth.js** - Authentication solution
- **Drizzle ORM** - Type-safe database toolkit
- **Vercel Postgres** - Serverless SQL database
- **Vercel Blob Storage** - File storage solution

### State Management
- **Zustand** - Lightweight state management
- **NextAuth.js** - Session management

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/           # Authentication routes
│   ├── (dashboard)/      # Protected dashboard routes
│   ├── api/              # API endpoints
│   └── globals.css       # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── dashboard/        # Dashboard-specific components
│   └── providers/        # Context providers
├── lib/                  # Utility libraries
│   ├── auth/            # Authentication utilities
│   ├── db/              # Database configuration
│   ├── utils/           # Helper functions
│   └── store.ts         # Zustand store
├── types/                # TypeScript type definitions
└── hooks/                # Custom React hooks
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Vercel account (for Postgres and Blob Storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd wingfit-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your actual values:
   ```env
   POSTGRES_URL="your-vercel-postgres-url"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   BLOB_READ_WRITE_TOKEN="your-vercel-blob-token"
   ```

4. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

### Using Vercel Postgres

1. Create a new Postgres database in your Vercel dashboard
2. Copy the connection string to your `.env.local`
3. Run the database migrations:
   ```bash
   npm run db:generate
   npm run db:push
   ```

### Database Schema

The application includes the following main entities:
- **Users** - User accounts and authentication
- **Blocs** - Individual workout exercises
- **Bloc Categories** - Exercise categories with color coding
- **Programs** - Structured workout programs
- **Program Steps** - Individual steps within programs
- **Personal Records** - User's best performances
- **Stash** - Quick notes and workout ideas
- **Health Watch Data** - Smartwatch integration data

## 🔐 Authentication

The application uses NextAuth.js with:
- Username/password authentication
- JWT sessions
- Protected routes
- Role-based access control (Super User vs Regular User)

## 📱 Features

### Dashboard
- Overview of today's workout plan
- Progress tracking and statistics
- Quick access to common actions

### Programs
- Create and manage workout programs
- Structured workout steps
- Exercise categorization

### Personal Records
- Track your best performances
- Multiple record types (kg, reps, time)
- Historical progress visualization

### Statistics
- Workout frequency analysis
- Performance trends
- Smartwatch data integration

### Stash
- Quick notes and workout ideas
- Exercise library
- Personal workout database

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on every push

### Environment Variables for Production

Make sure to set these in your production environment:
- `POSTGRES_URL` - Your Vercel Postgres connection string
- `NEXTAUTH_URL` - Your production domain
- `NEXTAUTH_SECRET` - A strong, unique secret
- `BLOB_READ_WRITE_TOKEN` - Your Vercel Blob Storage token

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:push` - Push database schema changes

### Code Style

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- TailwindCSS for styling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Original Wingfit project for inspiration
- shadcn/ui for beautiful components
- Vercel for excellent developer experience
- Next.js team for the amazing framework

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the documentation
- Join our community discussions

---

**Built with ❤️ using Next.js, TypeScript, and TailwindCSS**
