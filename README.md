# Reseller Outreach Tracker

A full-stack web application for tracking and managing reseller outreach contacts across WhatsApp, Instagram, and Facebook. Built for internal use by a small sales team.

## 🚀 Features

- **Dashboard**: View all contacts with summary statistics
- **Add Contacts**: Add new reseller contacts with duplicate checking
- **Search & Filter**: Search by phone, name, or business. Filter by platform, response, or team member
- **Edit & Delete**: Update or remove contacts
- **Export**: Export contacts to CSV
- **Real-time Updates**: Automatic refresh after CRUD operations
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **UI**: TailwindCSS + Shadcn UI components
- **Language**: TypeScript

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- A Supabase account and project

## 🔧 Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [Supabase](https://app.supabase.com)
2. Go to **SQL Editor** in your Supabase dashboard
3. Run the SQL schema from `database/schema.sql` to create the `contacts` table
4. Get your project URL and anon key from **Settings > API**

### 3. Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
reseller-outreach-tracker/
├── app/
│   ├── add-contact/
│   │   └── page.tsx          # Add contact form
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout with navigation
│   └── page.tsx               # Main dashboard
├── components/
│   └── ui/                    # Shadcn UI components
├── lib/
│   ├── supabaseClient.ts      # Supabase client configuration
│   └── utils.ts               # Utility functions
├── database/
│   └── schema.sql             # Database schema
└── README.md
```

## 🗄️ Database Schema

The `contacts` table includes:
- Platform (WhatsApp, Instagram, Facebook)
- Profile information (name, URL, phone, business name)
- Contact person (team member)
- Response status (No Response, Interested, Not Interested, Follow Up)
- Notes and timestamps

See `database/schema.sql` for the complete schema.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy!

The app will automatically use your Supabase database after deployment.

## 📝 Usage

1. **Add a Contact**: Click "Add Contact" in the navigation, fill in the form, and submit
2. **View Contacts**: All contacts are displayed on the dashboard
3. **Search**: Use the search bar to find contacts by phone, name, or business
4. **Filter**: Use dropdown filters to narrow down results
5. **Edit**: Click the edit icon on any contact to update information
6. **Delete**: Click the delete icon to remove a contact
7. **Export**: Click "Export CSV" to download all filtered contacts

## 🔒 Security Notes

- This app uses Supabase's Row Level Security (RLS). For internal use, you may want to disable RLS on the `contacts` table or configure appropriate policies.
- The app uses the anon key, which is safe to expose in client-side code when RLS is properly configured.

## 📄 License

Internal use only.

