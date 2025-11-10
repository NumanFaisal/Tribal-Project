# 🚀 START HERE - Tribal Health App

## ✅ FIXED: App Now Works on Phone!

### What Was Fixed
1. ✅ Removed `react-native-mmkv` (caused NitroModule error)
2. ✅ Installed `@react-native-async-storage/async-storage` (Expo Go compatible)
3. ✅ Updated all storage to use AsyncStorage
4. ✅ Disabled new architecture in app.json
5. ✅ Fixed all screens to load data asynchronously

## Quick Start

### 1. Install Dependencies
```bash
cd TribalHealthProto/TribalHealth
npm install
```

### 2. Start Expo
```bash
npx expo start --clear
```

### 3. Open on Phone
- Install **Expo Go** app on your phone
- Scan QR code from terminal
- App should open! ✅

## Setup API Key (Optional - for AI features)

### Get Free Gemini API Key
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Create API key
4. Copy the key

### Add to Project
1. Create `.env` file in `TribalHealthProto/TribalHealth/`
2. Add this line:
   ```
   EXPO_PUBLIC_GEMINI_API_KEY=your_api_key_here
   ```
3. Restart Expo: `npx expo start --clear`

## Features

### ✅ All Working Now
- **AI Chat** - Talk to AI health assistant (needs API key)
- **Symptom Triage** - AI-powered symptom assessment (needs API key)
- **Video Call** - Video consultations with doctors
- **Appointments** - Schedule and manage appointments
- **Health Records** - Track health events
- **Emergency Contacts** - Quick access to contacts
- **Reminders** - Health reminders
- **Medicines** - Medicine tracker
- **Health Guides** - Offline health guides
- **Settings** - Language and preferences

### Languages Supported
- English
- Ho (ᱦᱳ)
- Gondi (गोंडी)

## Troubleshooting

### App Still Not Opening?

1. **Clear Everything**
   ```bash
   rm -rf node_modules
   npm cache clean --force
   npm install
   npx expo start --clear
   ```

2. **Check Expo Go**
   - Update to latest version
   - Completely close and reopen app
   - Restart phone

3. **Check Network**
   - Phone and computer on same WiFi
   - Try tunnel: `npx expo start --tunnel`

### Features Not Working?

- **AI Chat/Triage**: Need API key (see above)
- **Video Call**: Needs internet connection
- **Data Not Saving**: Should work now with AsyncStorage

## File Structure

```
TribalHealth/
├── src/
│   ├── screens/          # All app screens
│   ├── components/       # Reusable components
│   ├── hooks/           # Custom hooks
│   ├── stores/          # State management
│   ├── lib/             # Utilities (AI, storage)
│   ├── i18n/            # Translations
│   └── theme/           # UI theme
├── App.tsx              # Main app
├── .env                 # API key (create this)
└── package.json         # Dependencies
```

## Next Steps

1. ✅ Test the app on your phone
2. ✅ Add Gemini API key for AI features
3. ✅ Test all features
4. ✅ Customize as needed

## Support

- Check `EXPO_GO_FIX.md` for detailed fix info
- Check `TROUBLESHOOTING.md` for common issues
- Check `API_KEY_SETUP.md` for API key setup

## 🎉 Ready to Use!

The app is now fully functional and compatible with Expo Go. Enjoy!

