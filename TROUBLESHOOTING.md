# Troubleshooting Guide - App Not Opening on Phone

## Common Issues and Solutions

### 1. Storage Import Error (FIXED)
**Issue**: The app was importing `storage.web` on all platforms, causing crashes on native devices.

**Solution**: Created platform-agnostic storage wrapper that automatically selects the correct implementation.

**Status**: ✅ Fixed - All imports now use `../lib/storage`

### 2. App Not Starting

#### Check if Expo is Running
```bash
cd TribalHealthProto/TribalHealth
npm start
```

You should see a QR code in the terminal. If not:
- Make sure you're in the correct directory
- Check if port 8081 is available
- Try: `npx expo start --clear`

#### Check Expo Go App
- Make sure you have **Expo Go** installed on your phone
- Android: [Download from Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- iOS: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)

#### Connect to Same Network
- Your phone and computer must be on the **same WiFi network**
- If using mobile data, it won't work with Expo Go

#### Scan QR Code
- **Android**: Open Expo Go app → Scan QR code from terminal
- **iOS**: Open Camera app → Scan QR code → Tap notification

### 3. Build Errors

#### Clear Cache and Reinstall
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Clear Expo cache
npx expo start --clear
```

#### Check Node Version
```bash
node --version
```
Should be Node.js 18+ or 20+

### 4. Missing Dependencies

#### Install All Dependencies
```bash
npm install
```

#### Check for Missing Packages
If you see errors about missing modules:
```bash
npm install <package-name>
```

### 5. API Key Not Set

#### Create .env File
Create a `.env` file in `TribalHealthProto/TribalHealth/`:
```env
EXPO_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

**Get API Key**: https://makersuite.google.com/app/apikey

#### Restart Expo After Adding .env
```bash
# Stop Expo (Ctrl+C)
# Start again
npx expo start --clear
```

### 6. Port Already in Use

#### Change Port
```bash
npx expo start --port 8082
```

Or kill the process using port 8081:
```bash
# Windows
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8081 | xargs kill
```

### 7. Metro Bundler Issues

#### Reset Metro Cache
```bash
npx expo start --clear
```

#### Watchman Issues (Mac/Linux)
```bash
watchman watch-del-all
```

### 8. Phone-Specific Issues

#### Android
- Enable **Developer Options** on your Android phone
- Enable **USB Debugging** (if using USB)
- Allow **Install from Unknown Sources** (if needed)
- Check if phone is connected: `adb devices`

#### iOS
- Make sure you're on the same WiFi network
- iOS Simulator: Press `i` in Expo terminal (Mac only)
- Physical device: Scan QR code with Camera app

### 9. Check Console for Errors

#### View Logs
- Check the terminal where Expo is running
- Check Expo Go app for error messages
- Look for red error screens in the app

#### Common Error Messages
- **"Unable to resolve module"**: Missing dependency, run `npm install`
- **"Network request failed"**: Check internet connection
- **"Storage error"**: Should be fixed with new storage implementation
- **"API key error"**: Set EXPO_PUBLIC_GEMINI_API_KEY in .env

### 10. Alternative: Use Tunnel

If same network doesn't work, use Expo's tunnel:
```bash
npx expo start --tunnel
```
Note: This requires Expo account (free)

### 11. Rebuild App

If nothing works, try a fresh start:
```bash
# Delete all caches
rm -rf node_modules
rm -rf .expo
npm cache clean --force

# Reinstall
npm install

# Start fresh
npx expo start --clear
```

## Still Not Working?

1. **Check Expo Go Version**: Update to latest version
2. **Check Expo CLI Version**: `npx expo --version` (should be latest)
3. **Check React Native Version**: Should match Expo SDK 54
4. **Try Web Version First**: `npx expo start --web` to verify app works
5. **Check Phone Storage**: Make sure phone has enough storage
6. **Restart Phone**: Sometimes a simple restart helps

## Getting Help

If you're still having issues:
1. Check the terminal output for specific error messages
2. Check Expo Go app for error screens
3. Take a screenshot of the error
4. Check Expo documentation: https://docs.expo.dev/

## Quick Test

To verify everything is set up correctly:
```bash
# 1. Install dependencies
npm install

# 2. Start Expo
npx expo start

# 3. Scan QR code with Expo Go app
# 4. App should open on your phone
```

If step 4 fails, check the error message and refer to the solutions above.

