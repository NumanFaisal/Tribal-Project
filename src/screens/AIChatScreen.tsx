import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { useSpeech } from '../hooks/useSpeech';
import { useSTT } from '../hooks/useSTT';
import { useGemini } from '../hooks/useGemini';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import { storage } from '../lib/storage';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export default function AIChatScreen() {
  const { t, lang } = useI18n();
  const { speak, stop: stopSpeech, speaking } = useSpeech();
  const { listening, text: sttText, start, stop: stopSTT, setText, error: sttError } = useSTT();
  const { chat, loading } = useGemini();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [messagesLoaded, setMessagesLoaded] = useState(false);

  useEffect(() => {
    if (sttText) {
      setMessage(sttText);
    }
  }, [sttText]);

  // Load messages on mount
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const { asyncStorage } = await import('../lib/storage');
        const stored = await asyncStorage.getString('ai_chat_history');
        if (stored) {
          setMessages(JSON.parse(stored));
        }
      } catch (error) {
        console.warn('Error loading chat history:', error);
      } finally {
        setMessagesLoaded(true);
      }
    };
    loadMessages();
  }, []);

  // Save messages when they change
  useEffect(() => {
    if (messagesLoaded) {
      const saveMessages = async () => {
        try {
          const { asyncStorage } = await import('../lib/storage');
          await asyncStorage.set('ai_chat_history', JSON.stringify(messages));
        } catch (error) {
          console.warn('Error saving chat history:', error);
        }
      };
      saveMessages();
    }
  }, [messages, messagesLoaded]);

  const handleMicPress = async () => {
    if (listening) {
      await stopSTT();
    } else {
      const locale = lang === 'en' ? 'en-US' : lang === 'ho' ? 'en-IN' : 'hi-IN';
      await start(locale);
    }
  };

  const handleSend = async () => {
    if (!message.trim() || loading) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message.trim(),
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setMessage('');
    setText('');

    try {
      // Convert message roles: 'assistant' -> 'model' for Gemini API
      // Keep last 10 messages for context (to avoid token limits)
      const chatHistory = updatedMessages.slice(-10).map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user' as 'user' | 'model',
        content: m.content,
      }));
      
      // Call Gemini API with healthcare-focused system instructions
      const result = await chat(chatHistory, lang);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result,
        timestamp: Date.now(),
      };

      setMessages([...updatedMessages, assistantMessage]);
      
      // Automatically speak the response (optional - user can disable if needed)
      try {
        speak(result, lang);
      } catch (speechError) {
        // If speech fails, continue silently - not critical
        console.warn('Speech error:', speechError);
      }
    } catch (error) {
      console.error('AI Chat Error:', error);
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: errorMsg.includes('API key') 
          ? t('ai_chat.error_api_key') || 'API key not configured. Please check your settings.'
          : errorMsg.includes('rate limit')
          ? t('ai_chat.error_rate_limit') || 'Too many requests. Please try again later.'
          : t('ai_chat.error_message') || 'Sorry, I encountered an error. Please try again.',
        timestamp: Date.now(),
      };
      setMessages([...updatedMessages, errorMessage]);
    }
  };

  const clearHistory = async () => {
    setMessages([]);
    try {
      const { asyncStorage } = await import('../lib/storage');
      await asyncStorage.set('ai_chat_history', JSON.stringify([]));
    } catch (error) {
      console.warn('Error clearing chat history:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('ai_chat.title')}</Text>
        {messages.length > 0 && (
          <TouchableOpacity onPress={clearHistory} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>🗑️</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        renderItem={({ item }) => (
          <View style={[
            styles.messageContainer,
            item.role === 'user' ? styles.userMessage : styles.assistantMessage
          ]}>
            <Text style={[
              styles.messageText,
              item.role === 'user' ? styles.userMessageText : styles.assistantMessageText
            ]}>
              {item.content}
            </Text>
            {item.role === 'assistant' && (
              <TouchableOpacity
                style={styles.speakButton}
                onPress={() => speaking ? stopSpeech() : speak(item.content, lang)}
              >
                <Text style={styles.speakButtonText}>
                  {speaking ? '⏸️' : '🔊'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>{t('ai_chat.welcome_message')}</Text>
          </View>
        }
      />

      <View style={styles.inputContainer}>
        <TouchableOpacity 
          style={[styles.micButton, listening && styles.micButtonActive]} 
          onPress={handleMicPress}
          disabled={loading}
        >
          <Text style={styles.micIcon}>{listening ? '🔴' : '🎤'}</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder={t('ai_chat.type_message')}
          value={message}
          onChangeText={setMessage}
          multiline
          placeholderTextColor={colors.textDisabled}
        />

        <TouchableOpacity 
          style={[styles.sendButton, (loading || !message.trim()) && styles.sendButtonDisabled]} 
          onPress={handleSend}
          disabled={loading || !message.trim()}
        >
          <Text style={styles.sendButtonText}>➤</Text>
        </TouchableOpacity>
      </View>

      {sttError && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{t('ai_chat.voice_error')}</Text>
        </View>
      )}

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>{t('common.disclaimer')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.primary,
  },
  title: {
    ...typography.h2,
    color: colors.white,
    flex: 1,
  },
  clearButton: {
    padding: spacing.sm,
  },
  clearButtonText: {
    fontSize: 20,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: spacing.md,
  },
  messageContainer: {
    maxWidth: '80%',
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  assistantMessage: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageText: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  userMessageText: {
    color: colors.white,
  },
  assistantMessageText: {
    color: colors.textPrimary,
  },
  speakButton: {
    alignSelf: 'flex-start',
    padding: spacing.xs,
    marginTop: spacing.xs,
  },
  speakButtonText: {
    fontSize: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.round,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micButtonActive: {
    backgroundColor: colors.error,
  },
  micIcon: {
    fontSize: 20,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surfaceVariant,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.round,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.textDisabled,
    opacity: 0.5,
  },
  sendButtonText: {
    fontSize: 20,
    color: colors.white,
  },
  errorContainer: {
    padding: spacing.sm,
    backgroundColor: colors.error + '20',
  },
  errorText: {
    ...typography.bodySmall,
    color: colors.error,
    textAlign: 'center',
  },
  disclaimer: {
    padding: spacing.md,
    backgroundColor: colors.warning + '20',
    borderTopWidth: 1,
    borderTopColor: colors.warning,
  },
  disclaimerText: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
