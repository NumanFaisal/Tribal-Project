import Constants from 'expo-constants';

// Get Gemini API key from environment variables
// Expo loads .env file automatically for EXPO_PUBLIC_* variables
const GEMINI_KEY = 
  Constants.expoConfig?.extra?.EXPO_PUBLIC_GEMINI_API_KEY || 
  process.env.EXPO_PUBLIC_GEMINI_API_KEY || 
  '';

// Debug: Log API key status (first 10 chars only for security)
if (__DEV__) {
  console.log('Gemini API Key Status:', GEMINI_KEY ? `Configured (${GEMINI_KEY.substring(0, 10)}...)` : 'NOT CONFIGURED');
  console.log('Constants.expoConfig?.extra:', Constants.expoConfig?.extra);
  console.log('process.env.EXPO_PUBLIC_GEMINI_API_KEY:', process.env.EXPO_PUBLIC_GEMINI_API_KEY ? 'Set' : 'Not set');
}

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

// Helper function to check if API key is configured
export function isGeminiConfigured(): boolean {
  return GEMINI_KEY.length > 0;
}

// Helper function to get API key status message
export function getApiKeyStatus(): string {
  if (!GEMINI_KEY) {
    return 'API key not configured. Please set EXPO_PUBLIC_GEMINI_API_KEY in your .env file.';
  }
  return 'API key configured.';
}

export async function geminiText(prompt: string, model = 'models/gemini-1.5-flash'): Promise<string> {
  if (!GEMINI_KEY) {
    throw new Error('Gemini API key not configured. Please add EXPO_PUBLIC_GEMINI_API_KEY to your .env file. Get your free API key from: https://makersuite.google.com/app/apikey');
  }

  try {
    const res = await fetch(`${BASE}/${model}:generateContent?key=${GEMINI_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      })
    });

    if (!res.ok) {
      const errorText = await res.text();
      let errorMessage = `Gemini API error (${res.status}): `;
      
      try {
        const errorData = JSON.parse(errorText);
        errorMessage += errorData.error?.message || errorText;
      } catch {
        errorMessage += errorText;
      }
      
      if (res.status === 401) {
        errorMessage = 'Invalid API key. Please check your EXPO_PUBLIC_GEMINI_API_KEY in .env file.';
      } else if (res.status === 429) {
        errorMessage = 'API rate limit exceeded. Please try again later.';
      }
      
      throw new Error(errorMessage);
    }

    const data = await res.json();
    
    if (!data.candidates || data.candidates.length === 0) {
      throw new Error('No response from Gemini API. The API might be unavailable.');
    }
    
    const text = data.candidates[0]?.content?.parts?.map((p: any) => p.text).join('') ?? '';
    
    if (!text) {
      throw new Error('Empty response from Gemini API.');
    }
    
    return text;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to communicate with Gemini API. Please check your internet connection.');
  }
}

export async function geminiChat(
  messages: Array<{ role: 'user' | 'model'; content: string }>,
  systemPrompt?: string
): Promise<string> {
  if (!GEMINI_KEY) {
    throw new Error('Gemini API key not configured. Please add EXPO_PUBLIC_GEMINI_API_KEY to your .env file. Get your free API key from: https://makersuite.google.com/app/apikey');
  }

  try {
    // Map messages to Gemini format
    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // Build request body - try systemInstruction first, fallback to prepending as user message
    const requestBody: any = { contents };
    
    if (systemPrompt) {
      // Try using systemInstruction (supported in Gemini 1.5)
      // If this fails, we'll fall back to prepending it as the first user message
      requestBody.systemInstruction = {
        parts: [{ text: systemPrompt }]
      };
    }

    let res = await fetch(`${BASE}/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    // If systemInstruction fails, try fallback approach
    if (!res.ok && systemPrompt) {
      const errorText = await res.text();
      try {
        const errorData = JSON.parse(errorText);
        // If error is about systemInstruction or unsupported feature, use fallback
        const errorMsg = errorData.error?.message || '';
        if (errorMsg.toLowerCase().includes('systeminstruction') || 
            errorMsg.toLowerCase().includes('not supported') || 
            res.status === 400) {
          // Fallback: prepend system prompt as first user message with context
          const systemMessage = `${systemPrompt}\n\nNow, please respond to the following conversation following the instructions above:`;
          const fallbackContents = [
            {
              role: 'user' as const,
              parts: [{ text: systemMessage }]
            },
            {
              role: 'model' as const,
              parts: [{ text: 'I understand. I will follow these instructions and provide helpful health guidance. How can I help you today?' }]
            },
            ...contents
          ];
          
          res = await fetch(`${BASE}/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: fallbackContents })
          });
        } else {
          // Re-throw original error if it's not about systemInstruction
          throw new Error(`Gemini API error (${res.status}): ${errorMsg || errorText}`);
        }
      } catch (parseError) {
        // If we can't parse error, try fallback anyway if status is 400
        if (res.status === 400 && systemPrompt) {
          const systemMessage = `${systemPrompt}\n\nNow, please respond to the following conversation:`;
          const fallbackContents = [
            {
              role: 'user' as const,
              parts: [{ text: systemMessage }]
            },
            ...contents
          ];
          
          res = await fetch(`${BASE}/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: fallbackContents })
          });
        } else {
          throw new Error(`Gemini API error (${res.status}): ${errorText}`);
        }
      }
    }

    if (!res.ok) {
      const errorText = await res.text();
      let errorMessage = `Gemini API error (${res.status}): `;
      
      try {
        const errorData = JSON.parse(errorText);
        errorMessage += errorData.error?.message || errorText;
      } catch {
        errorMessage += errorText;
      }
      
      if (res.status === 401) {
        errorMessage = 'Invalid API key. Please check your EXPO_PUBLIC_GEMINI_API_KEY in .env file.';
      } else if (res.status === 429) {
        errorMessage = 'API rate limit exceeded. Please try again later.';
      }
      
      throw new Error(errorMessage);
    }

    const data = await res.json();
    
    if (!data.candidates || data.candidates.length === 0) {
      throw new Error('No response from Gemini API. The API might be unavailable.');
    }
    
    const text = data.candidates[0]?.content?.parts?.map((p: any) => p.text).join('') ?? '';
    
    if (!text) {
      throw new Error('Empty response from Gemini API.');
    }
    
    return text;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to communicate with Gemini API. Please check your internet connection.');
  }
}
