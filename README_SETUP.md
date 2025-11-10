# Tribal Health App - Setup Instructions

## Overview
A classic, minimal healthcare mobile app for tribal communities with AI-powered health assistance, video consultations, and multi-language support.

## Features
- 🤖 **AI Health Assistant**: Voice-enabled conversations with Gemini AI in native languages
- 📹 **Video Consultations**: Jitsi-powered video calls with doctors
- 🏥 **Symptom Triage**: AI-powered symptom assessment
- 💊 **Medicine Tracker**: Track medications and reminders
- 📋 **Health Records**: Keep track of consultations, medications, symptoms, and tests
- 📅 **Appointments**: Schedule and manage doctor appointments
- 🚨 **Emergency Contacts**: Quick access to emergency contacts and numbers
- ⏰ **Health Reminders**: Set reminders for medicines, appointments, and checkups
- 📚 **Health Guides**: Offline health guides in multiple languages
- 🌍 **Multi-language Support**: English, Ho (ᱦᱳ), Gondi (गोंडी)

## Setup Instructions

### 1. Install Dependencies
```bash
cd TribalHealthProto/TribalHealth
npm install
```

### 2. Configure Gemini API Key

Create a `.env` file in the `TribalHealthProto/TribalHealth` directory:

```env
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

**Get your free Gemini API key:**
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key and paste it in the `.env` file

### 3. Run the App

#### Web (Development)
```bash
npm start
# or
npx expo start --web
```

#### Android
```bash
npx expo start
# Scan QR code with Expo Go app
# Or press 'a' to open Android emulator
```

#### iOS
```bash
npx expo start
# Scan QR code with Camera app
# Or press 'i' to open iOS simulator (macOS only)
```

## Tech Stack
- **Framework**: Expo SDK 54 with React Native and TypeScript
- **State Management**: Zustand
- **Navigation**: React Navigation (Native Stack)
- **Internationalization**: react-i18next
- **AI Integration**: Google Gemini 1.5-flash (FREE tier)
- **Voice**: expo-speech (TTS), @react-native-voice/voice (STT)
- **Video Calls**: Jitsi Meet via WebView
- **Storage**: MMKV (offline-first local storage)

## Important Notes
- **Offline-First**: Most features work without internet (guides, medicines, settings, records)
- **AI Features**: Require internet connection and valid Gemini API key
- **Video Calls**: Require internet connection
- **Safety Disclaimers**: All AI outputs include medical disclaimer text
- **Accessibility**: Large tap targets, screen reader support, high contrast mode

## UI Design
- **Classic Minimal Design**: Clean, professional healthcare interface
- **Color Scheme**: Medical blue (#2C5F7C) with healthcare green accents
- **Typography**: Clear, readable fonts with proper hierarchy
- **Responsive**: Works on all screen sizes

## Features in Detail

### AI Health Assistant
- Voice and text input
- Conversational chat interface
- Conversation history
- Text-to-speech in native languages
- Health guidance (not medical diagnosis)

### Video Consultations
- Create or join video call rooms
- Share room codes with doctors
- Jitsi Meet integration
- Works on web and mobile

### Health Records
- Track consultations, medications, symptoms, and tests
- Categorize records by type
- Search and filter records
- Offline storage

### Emergency Contacts
- Add emergency contacts
- Quick call buttons
- Set primary contact
- Emergency numbers (108, 102)

### Appointments
- Schedule doctor appointments
- Track upcoming and past appointments
- Mark appointments as completed
- Cancel appointments

### Health Reminders
- Set reminders for medicines, appointments, and checkups
- Repeat on specific days
- Enable/disable reminders
- Multiple reminder types

## Support
For issues or questions, please check the documentation or contact support.

## License
This project is for educational and healthcare purposes.

