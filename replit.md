# Tribal Healthcare Mobile App

## Overview
An offline-first Expo React Native mobile healthcare app for remote tribal communities. Features AI-powered health assistance using Google Gemini, video consultations via Jitsi, and multi-language support (English, Ho, Gondi).

## Tech Stack
- **Framework**: Expo SDK 54 with React Native and TypeScript
- **State Management**: Zustand
- **Navigation**: React Navigation (Native Stack)
- **Internationalization**: react-i18next
- **AI Integration**: Google Gemini 1.5-flash via REST API
- **Voice**: expo-speech (TTS), @react-native-voice/voice (STT)
- **Video Calls**: Jitsi Meet via WebView
- **Storage**: MMKV (offline-first local storage)
- **Forms**: react-hook-form + Zod validation
- **UI**: React Native Paper with custom styling

## Project Structure
```
TribalHealth/
├── src/
│   ├── screens/          # Main app screens
│   ├── components/       # Reusable components
│   ├── navigation/       # Navigation setup
│   ├── hooks/           # Custom hooks (useI18n, useSpeech, useSTT, useGemini)
│   ├── stores/          # Zustand stores
│   ├── lib/             # AI integration, prompts
│   ├── i18n/            # Translation files (en, ho, gondi)
│   └── data/            # Offline content (guides, clinics)
├── App.tsx              # Main app entry point
└── .env                 # Environment variables
```

## Key Features
1. **AI Health Chatbot**: Voice-enabled conversations with Gemini AI in user's language
2. **Symptom Triage**: Structured risk assessment (low/medium/high) with self-care guidance
3. **Video Consultations**: Jitsi-powered video calls (create/join rooms)
4. **Medicine Tracker**: Local medication reminders
5. **Offline Health Guides**: First-aid, hygiene tips in 3 languages
6. **Multi-language Support**: English, Ho (ᱦᱳ), Gondi (गोंडी) with runtime switching

## Environment Setup
Create a `.env` file:
```
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

Get your Gemini API key from: https://makersuite.google.com/app/apikey

## Running the App

### Web (Development)
```bash
cd TribalHealth
npm start
# or
npx expo start --web
```

### Android
```bash
npx expo start
# Scan QR code with Expo Go app
# Or press 'a' to open Android emulator
```

### iOS
```bash
npx expo start
# Scan QR code with Camera app
# Or press 'i' to open iOS simulator (macOS only)
```

## Important Notes
- **Offline-First**: Most features work without internet (guides, medicines, settings)
- **AI Features**: Require internet connection and valid Gemini API key
- **Video Calls**: Require internet connection
- **Safety Disclaimers**: All AI outputs include medical disclaimer text
- **Accessibility**: Large tap targets, screen reader support, high contrast mode

## Architecture Decisions
1. **No Backend Required**: Uses Gemini REST API directly, Jitsi public servers
2. **MMKV for Storage**: Fast, synchronous local storage for offline data
3. **Modular Hooks**: Separate concerns (speech, AI, i18n) for maintainability
4. **Safety-First**: All health advice includes disclaimers, never diagnoses

## Recent Changes (2025-11-10)
- Initial project setup with Expo TypeScript template
- Implemented full multi-language support (English, Ho, Gondi)
- Created AI integration with Gemini 1.5-flash (chat, triage, report simplification)
- Built all 8 screens (Onboarding, Home, AI Chat, Triage, Video, Medicines, Guides, Settings)
- Set up offline-first storage with platform-specific abstraction (MMKV for native, localStorage for web)
- Configured navigation with React Navigation native stack
- Added custom hooks for speech (TTS), STT (voice input), i18n, and Gemini
- Integrated Jitsi for video consultations via WebView
- Implemented voice-enabled AI chat: mic press → STT → Gemini → TTS
- Created Zustand stores for settings and medicines with persistent storage
- Added offline health guides and clinic data in all three languages
- Configured Expo workflow to run on port 5000 for web development

## Next Steps
- Add image analysis for prescriptions/rashes (multimodal Gemini)
- Implement medication reminder notifications
- Add offline symptom database
- Create detailed guide viewing screen
- Add bookmark functionality for guides
- Implement response streaming for AI chat
