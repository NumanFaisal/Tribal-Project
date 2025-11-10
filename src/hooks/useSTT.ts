import Voice from '@react-native-voice/voice';
import { useEffect, useState } from 'react';

export function useSTT() {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Voice.onSpeechResults = (e) => {
      if (e.value && e.value.length > 0) {
        setText(e.value[0]);
      }
    };

    Voice.onSpeechError = (e) => {
      setError(e.error?.message || 'Speech recognition error');
      setListening(false);
    };

    return () => {
      Voice.destroy().catch(() => {});
    };
  }, []);

  const start = async (locale: string = 'en-IN') => {
    try {
      setError(null);
      setText('');
      setListening(true);
      await Voice.start(locale);
    } catch (err) {
      setError('Failed to start voice recognition');
      setListening(false);
    }
  };

  const stop = async () => {
    try {
      setListening(false);
      await Voice.stop();
    } catch (err) {
      setError('Failed to stop voice recognition');
    }
  };

  return { listening, text, start, stop, setText, error };
}
