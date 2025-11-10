# API Key Configuration Fix

## Issue
The API key was not being loaded properly from the `.env` file, causing the AI Chat feature to fail.

## Solution Applied

1. **Created `app.config.js`** to load environment variables using `dotenv`
2. **Installed `dotenv` package** to read `.env` file
3. **Updated API key loading** to check both `Constants.expoConfig.extra` and `process.env`
4. **Added debug logging** to help diagnose API key loading issues

## Steps to Fix

### 1. Verify .env File
Make sure `.env` file exists in `TribalHealthProto/TribalHealth/` directory with:
```
EXPO_PUBLIC_GEMINI_API_KEY=AIzaSyAy05PiI2M_V2fwsxuarpjioaDp242ISLk
```

### 2. Restart Expo
**IMPORTANT**: You must restart Expo for the API key to be loaded:

```bash
# Stop Expo (Ctrl+C)
# Then restart with clear cache:
npx expo start --clear
```

### 3. Verify API Key is Loaded
Check the console logs when the app starts. You should see:
```
Gemini API Key Status: Configured (AIzaSyAy05...)
```

## Troubleshooting

### If API key still not loading:

1. **Check app.config.js exists** - It should be in the root directory
2. **Verify dotenv is installed** - Run `npm install dotenv`
3. **Check .env file location** - Must be in `TribalHealthProto/TribalHealth/` directory
4. **Verify .env file format** - No quotes, no spaces around `=`
5. **Clear Expo cache** - Run `npx expo start --clear`
6. **Rebuild the app** - Sometimes a full rebuild is needed

### Alternative: Hardcode for Testing (Not Recommended)
If you need to test immediately, you can temporarily hardcode the API key in `src/lib/ai.ts`:

```typescript
const GEMINI_KEY = 'AIzaSyAy05PiI2M_V2fwsxuarpjioaDp242ISLk';
```

**⚠️ Warning**: Remove this before committing to Git!

## Video Call Feature

The video call feature now shows a **dummy/mock interface** when you click "Create Room". This provides a visual representation of a video call without requiring an actual Jitsi connection.

### Features:
- Mock video call interface
- Room code generation
- Video call controls (mute, video, speaker, end call)
- Self video view (picture-in-picture)
- Doctor video view (main screen)

To implement real video calls later, you can integrate with:
- Jitsi Meet
- Agora
- Twilio Video
- Zoom SDK
- Or any other video conferencing service

