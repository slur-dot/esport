# Social Login Setup Guide

This guide explains how to set up Facebook, Google, and Discord login for your esports platform.

## What's Been Implemented

✅ **User Model Updates**
- Added `socialProviders` field to store social login data
- Made password optional for social login users
- Added methods to manage social providers

✅ **NextAuth Configuration**
- Set up Google, Facebook, and Discord providers
- Configured MongoDB adapter for session management
- Added custom callbacks for user creation and session handling

✅ **Frontend Updates**
- Updated login page with social login buttons
- Updated signup page with social login options
- Integrated NextAuth with existing authentication flow

✅ **Backend Integration**
- Added social login endpoint
- Updated authentication controller to handle social logins
- Maintained compatibility with existing auth system

## Setup Instructions

### 1. Environment Variables

Copy the environment variables from `env.development.example` to `.env`:

```bash
cp env.development.example .env
```

Then fill in the following OAuth credentials:

#### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
5. Set application type to "Web application"
6. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)
7. Copy Client ID and Client Secret to your `.env` file

#### Facebook OAuth Setup
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app or select existing one
3. Add "Facebook Login" product
4. In Facebook Login settings, add Valid OAuth Redirect URIs:
   - `http://localhost:3000/api/auth/callback/facebook` (development)
   - `https://yourdomain.com/api/auth/callback/facebook` (production)
5. Copy App ID and App Secret to your `.env` file

#### Discord OAuth Setup
1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to "OAuth2" section
4. Add redirect URIs:
   - `http://localhost:3000/api/auth/callback/discord` (development)
   - `https://yourdomain.com/api/auth/callback/discord` (production)
5. Copy Client ID and Client Secret to your `.env` file

### 2. Required Environment Variables

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-nextauth-secret-32-characters-minimum
NEXTAUTH_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Facebook OAuth
FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret

# Discord OAuth
DISCORD_CLIENT_ID=1395127833264652308
DISCORD_CLIENT_SECRET=X5xTQ-NDPqIfi5qJFbCg1DKwbC9L-H8c

# Database
MONGO_URI=your-mongodb-connection-string
```

### 3. Install Dependencies

Make sure you have the required packages installed:

```bash
npm install next-auth@beta @next-auth/mongodb-adapter
```

### 4. Database Setup

The social login implementation uses MongoDB to store user data. Make sure your MongoDB connection is working and the database is accessible.

### 5. Testing the Implementation

1. Start your development servers:
   ```bash
   # Frontend
   npm run dev
   
   # Backend (in separate terminal)
   cd backend && npm run dev
   ```

2. Navigate to `http://localhost:3000/login` or `http://localhost:3000/signup`

3. Click on any of the social login buttons (Google, Facebook, Discord)

4. Complete the OAuth flow with the respective provider

5. Verify that the user is created in your MongoDB database

## How It Works

### Authentication Flow

1. **Social Login Click**: User clicks on Google/Facebook/Discord button
2. **OAuth Redirect**: NextAuth redirects to the provider's OAuth page
3. **User Authorization**: User authorizes the application
4. **Callback Processing**: NextAuth receives the callback with user data
5. **User Creation/Update**: 
   - If user exists by email, adds social provider to existing account
   - If user doesn't exist, creates new user with social provider data
6. **Session Creation**: NextAuth creates a JWT session
7. **Redirect**: User is redirected back to the application

### Data Storage

Social login data is stored in the `socialProviders` array in the user document:

```javascript
{
  _id: ObjectId,
  email: "user@example.com",
  username: "user123",
  socialProviders: [
    {
      provider: "google",
      providerId: "google-user-id",
      email: "user@example.com",
      name: "User Name",
      avatar: "https://avatar-url.com/image.jpg",
      profile: { /* full provider profile */ }
    }
  ]
}
```

### Security Features

- ✅ OAuth 2.0 compliant
- ✅ CSRF protection via NextAuth
- ✅ Secure session management
- ✅ Token encryption
- ✅ Provider verification

## Troubleshooting

### Common Issues

1. **"OAuth Error: Invalid redirect URI"**
   - Make sure your redirect URIs in the provider settings match exactly
   - Check that NEXTAUTH_URL is set correctly

2. **"User creation failed"**
   - Verify MongoDB connection
   - Check that required fields are properly set

3. **"Social login button not working"**
   - Ensure all environment variables are set
   - Check browser console for errors
   - Verify NextAuth configuration

### Debug Mode

Add this to your `.env` for detailed NextAuth logs:

```env
NEXTAUTH_DEBUG=true
```

## Production Deployment

For production deployment:

1. Update redirect URIs in all provider settings to use your production domain
2. Set production environment variables
3. Use `env.production.example` as a template
4. Ensure HTTPS is enabled (required for OAuth)

## Security Considerations

- Never commit OAuth secrets to version control
- Use environment variables for all sensitive data
- Regularly rotate OAuth secrets
- Monitor OAuth usage in provider dashboards
- Implement rate limiting for authentication endpoints

## Support

If you encounter issues:
1. Check the browser console for errors
2. Review NextAuth documentation
3. Verify provider OAuth settings
4. Check MongoDB connectivity
5. Ensure all environment variables are set correctly 