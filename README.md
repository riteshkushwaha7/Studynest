# StudyNest

A beautiful study time management application built with Next.js 14, Supabase authentication, and MongoDB. Schedule quiet study blocks, get email reminders, and maintain focus with a weather app-inspired UI.

## Features

- 🔐 **Supabase Authentication** - Secure email/password authentication
- 📅 **Quiet Block Management** - Create, view, and delete study time blocks
- ⏰ **Smart Scheduling** - Prevents overlapping study sessions
- 📧 **Email Notifications** - Get reminded 10 minutes before your study sessions
- 🎨 **Beautiful UI** - Weather app-inspired design with Tailwind CSS
- 🛡️ **Protected Routes** - Secure dashboard accessible only to authenticated users

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Authentication**: Supabase Auth
- **Database**: MongoDB with quiet_blocks collection
- **Email**: Supabase Edge Functions with CRON jobs
- **Styling**: Tailwind CSS with glassmorphism effects

## Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB_NAME=studynest
```

### 2. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Enable email authentication in your Supabase dashboard
3. Configure your project URL and keys in the environment variables
4. Deploy the Edge Functions for email notifications

### 3. MongoDB Setup

1. Create a MongoDB database (local or cloud)
2. Create a collection named `quiet_blocks` with the following schema:
   ```javascript
   {
     user_id: String,        // Supabase user ID
     start_time: Date,       // Study session start time
     end_time: Date,         // Study session end time
     created_at: Date,       // When the block was created
     notified: Boolean       // Whether email notification was sent
   }
   ```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Edge Functions Setup

### Deploy Email Notification Function

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Login to Supabase:
   ```bash
   supabase login
   ```

3. Link your project:
   ```bash
   supabase link --project-ref your-project-ref
   ```

4. Deploy the functions:
   ```bash
   supabase functions deploy notify-quiet-blocks
   supabase functions deploy send-email
   ```

5. Set up CRON job for notifications:
   ```bash
   supabase functions deploy notify-quiet-blocks --no-verify-jwt
   ```

### CRON Job Configuration

The `notify-quiet-blocks` function should be set up to run every minute. You can configure this in your Supabase dashboard under Edge Functions or use a service like Vercel Cron Jobs.

## Project Structure

```
studynest/
├── src/
│   ├── app/                    # Next.js 14 app directory
│   │   ├── api/               # API routes
│   │   ├── dashboard/         # Protected dashboard page
│   │   ├── login/             # Login page
│   │   ├── signup/            # Signup page
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── auth/              # Authentication components
│   │   └── dashboard/         # Dashboard components
│   ├── lib/                   # Utility libraries
│   │   ├── supabase/          # Supabase client configuration
│   │   └── mongodb.ts         # MongoDB connection
│   └── types/                 # TypeScript type definitions
├── supabase/
│   └── functions/             # Edge Functions
│       ├── notify-quiet-blocks/  # CRON job for notifications
│       └── send-email/           # Email sending function
└── README.md
```

## API Endpoints

### Quiet Blocks API

- `GET /api/quiet-blocks` - Get all quiet blocks for authenticated user
- `POST /api/quiet-blocks` - Create a new quiet block
- `DELETE /api/quiet-blocks/[id]` - Delete a quiet block

### Request/Response Examples

#### Create Quiet Block
```javascript
POST /api/quiet-blocks
{
  "start_time": "2024-01-15T10:00:00.000Z",
  "end_time": "2024-01-15T12:00:00.000Z"
}
```

#### Response
```javascript
{
  "success": true,
  "data": {
    "_id": "...",
    "user_id": "user-uuid",
    "start_time": "2024-01-15T10:00:00.000Z",
    "end_time": "2024-01-15T12:00:00.000Z",
    "created_at": "2024-01-15T09:30:00.000Z",
    "notified": false
  }
}
```

## Features in Detail

### Authentication
- Secure email/password authentication via Supabase
- Protected routes with middleware
- Automatic redirects for authenticated/unauthenticated users

### Quiet Block Management
- Create study time blocks with start and end times
- Validation to prevent overlapping sessions
- Automatic `created_at` timestamp
- User-specific data isolation

### Email Notifications
- CRON job runs every minute
- Checks for blocks starting within next 10 minutes
- Sends beautiful HTML email notifications
- Marks blocks as notified to prevent duplicates

### UI/UX
- Weather app-inspired design
- Glassmorphism effects with backdrop blur
- Responsive layout for all devices
- Smooth animations and transitions
- Intuitive form validation and error handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.