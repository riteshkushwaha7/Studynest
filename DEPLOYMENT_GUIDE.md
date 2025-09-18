# StudyNest Deployment Guide

## 🚀 Deploy to Vercel

### Step 1: Push to GitHub

1. **Initialize Git repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: StudyNest app"
   ```

2. **Create GitHub repository:**
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it `studynest`
   - Make it public
   - Don't initialize with README

3. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/studynest.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign in with GitHub**
3. **Click "New Project"**
4. **Import your `studynest` repository**
5. **Configure Environment Variables:**

   Add these environment variables in Vercel:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://oyqysggxqvogayscszat.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95cXlzZ2d4cXZvZ2F5c2NzemF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxOTQzMTIsImV4cCI6MjA3Mzc3MDMxMn0.abUPFKPKOBeTarK4BGo2rI04KUQ2PwpEmSqJzrtwfEQ
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95cXlzZ2d4cXZvZ2F5c2NzemF0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODE5NDMxMiwiZXhwIjoyMDczNzcwMzEyfQ.tAUparL-xL1UBQZWW4kZ_2JyVnooMMkTEBixl3syvPg
   MONGODB_URI=mongodb+srv://studynest-user:MongoDb%401227@cluster0.oe2fcxx.mongodb.net/studynest?retryWrites=true&w=majority&appName=Cluster0
   MONGODB_DB_NAME=studynest
   ```

6. **Deploy!**

### Step 3: Deploy Supabase Edge Functions

1. **Install Supabase CLI:**
   ```bash
   npm install -g supabase
   ```

2. **Login to Supabase:**
   ```bash
   supabase login
   ```

3. **Link your project:**
   ```bash
   supabase link --project-ref oyqysggxqvogayscszat
   ```

4. **Deploy functions:**
   ```bash
   supabase functions deploy notify-quiet-blocks
   supabase functions deploy send-email
   ```

5. **Set up CRON job:**
   - Go to your Supabase dashboard
   - Navigate to Edge Functions
   - Set up CRON trigger for `notify-quiet-blocks`
   - Schedule: `* * * * *` (every minute)

### Step 4: Configure MongoDB Atlas

1. **Go to [mongodb.com/atlas](https://mongodb.com/atlas)**
2. **Add Vercel IP addresses to whitelist:**
   - Go to Network Access
   - Add IP Address: `0.0.0.0/0` (allow all IPs)
   - Or add specific Vercel IP ranges

### Step 5: Test Your Deployment

1. **Visit your Vercel URL**
2. **Test signup/login**
3. **Create quiet blocks**
4. **Check MongoDB for saved data**
5. **Test email notifications**

## 🎉 Your StudyNest App is Live!

Your app will be available at: `https://your-project-name.vercel.app`

## 📝 Environment Variables Summary

Make sure these are set in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `MONGODB_URI`
- `MONGODB_DB_NAME`

## 🔧 Troubleshooting

- **Build fails**: Check environment variables
- **MongoDB connection fails**: Check IP whitelist
- **Email not working**: Check Supabase Edge Functions
- **Authentication fails**: Check Supabase configuration
