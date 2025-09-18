# StudyNest Deployment Guide

This guide will help you deploy StudyNest to production.

## Prerequisites

- Supabase project with authentication enabled
- MongoDB database (local or cloud)
- Vercel account (recommended for Next.js deployment)

## Deployment Steps

### 1. Environment Variables

Set up the following environment variables in your deployment platform:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB_NAME=studynest
```

### 2. Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Set the environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### 3. Deploy Supabase Edge Functions

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Deploy functions
supabase functions deploy notify-quiet-blocks
supabase functions deploy send-email
```

### 4. Set up CRON Job

Configure the `notify-quiet-blocks` function to run every minute:

1. Go to your Supabase dashboard
2. Navigate to Edge Functions
3. Set up a CRON trigger for the function
4. Configure it to run every minute: `* * * * *`

### 5. Configure Email Service

For production email sending, integrate with a service like:

- **SendGrid**: Professional email delivery
- **Resend**: Developer-friendly email API
- **AWS SES**: Cost-effective email service

Update the `send-email` function to use your chosen service.

## Production Checklist

- [ ] Environment variables configured
- [ ] Supabase authentication enabled
- [ ] MongoDB database accessible
- [ ] Edge functions deployed
- [ ] CRON job configured
- [ ] Email service integrated
- [ ] Domain configured (if using custom domain)
- [ ] SSL certificate active
- [ ] Error monitoring set up (Sentry, etc.)

## Monitoring

Monitor your application with:

- **Vercel Analytics**: Performance and usage metrics
- **Supabase Dashboard**: Database and auth metrics
- **MongoDB Atlas**: Database performance
- **Edge Function Logs**: Function execution logs

## Troubleshooting

### Common Issues

1. **Authentication not working**: Check Supabase URL and keys
2. **Database connection failed**: Verify MongoDB URI and network access
3. **Email notifications not sending**: Check Edge Function logs and email service configuration
4. **CRON job not running**: Verify function deployment and CRON configuration

### Debug Commands

```bash
# Check function logs
supabase functions logs notify-quiet-blocks

# Test function locally
supabase functions serve

# Check database connection
supabase db ping
```

## Security Considerations

- Use environment variables for all secrets
- Enable Supabase RLS (Row Level Security) if using Supabase database
- Use HTTPS in production
- Implement rate limiting for API endpoints
- Regular security updates for dependencies

## Performance Optimization

- Enable Next.js Image Optimization
- Use MongoDB indexes for better query performance
- Implement caching for frequently accessed data
- Optimize bundle size with dynamic imports
- Use CDN for static assets
