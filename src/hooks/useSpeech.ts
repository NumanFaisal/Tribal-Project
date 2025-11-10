import * as Speech from 'expo-speech';
import { useState } from 'react';

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);

  const speak = (text: string, lang: string = 'en-US') => {
    setSpeaking(true);
    Speech.speak(text, {
      language: lang === 'en' ? 'en-US' : lang === 'ho' ? 'en-IN' : 'hi-IN',
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false)
    });
  };

  const stop = () => {
    Speech.stop();
    setSpeaking(false);
  };

  return { speak, stop, speaking };
}
