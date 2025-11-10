import { useState } from 'react';
import { geminiText, geminiChat } from '../lib/ai';
import { SYSTEM_HEALTH_COACH, triagePrompt, reportSimplifierPrompt, TriageInput, TriageResult } from '../lib/prompts';

export function useGemini() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chat = async (
    messages: Array<{ role: 'user' | 'model'; content: string }>,
    lang: string = 'en'
  ): Promise<string> => {
    setLoading(true);
    setError(null);
    try {
      const systemPrompt = SYSTEM_HEALTH_COACH(lang);
      const response = await geminiChat(messages, systemPrompt);
      return response;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to get AI response';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const triage = async (payload: TriageInput, lang: string = 'en'): Promise<TriageResult> => {
    setLoading(true);
    setError(null);
    try {
      const prompt = triagePrompt(payload, lang);
      const response = await geminiText(prompt);
      
      // Try to extract JSON from response
      let jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        // Try to find JSON in code blocks
        jsonMatch = response.match(/```json\s*(\{[\s\S]*?\})\s*```/);
        if (jsonMatch) {
          jsonMatch = [jsonMatch[0], jsonMatch[1]];
        }
      }
      
      if (!jsonMatch) {
        console.error('AI Response:', response);
        throw new Error('Invalid response format from AI. Please try again.');
      }
      
      let result: TriageResult;
      try {
        result = JSON.parse(jsonMatch[0] || jsonMatch[1]);
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError, 'Response:', jsonMatch[0]);
        throw new Error('Failed to parse AI response. Please try again.');
      }
      
      // Validate result structure
      if (!result.risk || !['low', 'medium', 'high'].includes(result.risk)) {
        throw new Error('Invalid risk level in AI response.');
      }
      
      // Ensure arrays exist
      result.what_to_do = result.what_to_do || [];
      result.red_flags = result.red_flags || [];
      result.see_doctor = result.see_doctor ?? false;
      
      return result;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to analyze symptoms';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const explainReport = async (
    textOrImage: { text?: string; base64Image?: string },
    lang: string = 'en'
  ): Promise<string> => {
    setLoading(true);
    setError(null);
    try {
      if (!textOrImage.text) {
        throw new Error('Image analysis not yet implemented');
      }
      
      const prompt = reportSimplifierPrompt(textOrImage.text, lang);
      const response = await geminiText(prompt);
      return response;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to explain report';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { chat, triage, explainReport, loading, error };
}
