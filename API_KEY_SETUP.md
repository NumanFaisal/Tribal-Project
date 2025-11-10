# Gemini API Key Setup Guide

## Why You Need an API Key

The AI Chat and Symptom Triage features use Google's Gemini AI (free tier) to provide health assistance. Without an API key, these features will not work.

## How to Get a Free Gemini API Key

1. **Visit Google AI Studio**
   - Go to: https://makersuite.google.com/app/apikey
   - Or: https://aistudio.google.com/app/apikey

2. **Sign In**
   - Sign in with your Google account
   - You may need to accept terms of service

3. **Create API Key**
   - Click "Create API Key" button
   - Select "Create API key in new project" (or use existing project)
   - Copy the API key that appears

4. **Add to Your Project**
   - Create a `.env` file in `TribalHealthProto/TribalHealth/` directory
   - Add this line:
     ```
     EXPO_PUBLIC_GEMINI_API_KEY=your_api_key_here
     ```
   - Replace `your_api_key_here` with your actual API key

5. **Restart Expo**
   - Stop Expo (Ctrl+C in terminal)
   - Start again: `npx expo start --clear`
   - The `--clear` flag ensures the new environment variable is loaded

## Important Notes

- **Free Tier**: Gemini API has a generous free tier - perfect for development and testing
- **Rate Limits**: Free tier has rate limits, but sufficient for personal use
- **Security**: Never commit your `.env` file to Git (it's already in .gitignore)
- **Restart Required**: After adding/changing API key, you must restart Expo

## Troubleshooting

### API Key Not Working?

1. **Check .env file location**
   - Must be in: `TribalHealthProto/TribalHealth/.env`
   - Not in the root directory

2. **Check .env file format**
   - Must start with `EXPO_PUBLIC_`
   - No spaces around `=`
   - No quotes needed around the key

3. **Restart Expo**
   ```bash
   npx expo start --clear
   ```

4. **Check API Key**
   - Make sure you copied the entire key
   - No extra spaces or characters
   - Key should start with `AIza...`

5. **Test API Key**
   - Visit: https://aistudio.google.com/app/apikey
   - Check if your key is active
   - Regenerate if needed

### Error Messages

- **"API key not configured"**: `.env` file missing or API key not set
- **"Invalid API key"**: Wrong API key or key was deleted
- **"Rate limit exceeded"**: Too many requests - wait a few minutes
- **"Network error"**: Check internet connection

## Alternative: Use Without API Key

If you don't want to use AI features:
- AI Chat will show error messages
- Symptom Triage will not work
- Other features (Video Call, Appointments, etc.) work without API key

## Need Help?

- Check Gemini API documentation: https://ai.google.dev/docs
- Check Expo environment variables: https://docs.expo.dev/guides/environment-variables/
- Verify your API key at: https://aistudio.google.com/app/apikey

