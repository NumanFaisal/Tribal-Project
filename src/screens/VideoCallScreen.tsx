import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { nanoid } from 'nanoid/non-secure';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';
import Button from '../components/Button';

export default function VideoCallScreen() {
  const { t } = useI18n();
  const [roomCode, setRoomCode] = useState('');
  const [inCall, setInCall] = useState(false);

  const createRoom = () => {
    try {
      const room = `tribal-health-${nanoid(8)}`;
      // Create dummy video call room (no actual Jitsi connection)
      setRoomCode(room);
      setInCall(true);
    } catch (error) {
      console.error('Error creating room:', error);
      alert('Failed to create video room. Please try again.');
    }
  };

  const joinRoom = () => {
    if (!roomCode.trim()) {
      alert('Please enter a room code');
      return;
    }
    
    try {
      // Clean room code - remove any extra characters
      const cleanRoomCode = roomCode.trim();
      // Join dummy video call room
      setRoomCode(cleanRoomCode);
      setInCall(true);
    } catch (error) {
      console.error('Error joining room:', error);
      alert('Failed to join video room. Please check the room code and try again.');
    }
  };

  const endCall = () => {
    setInCall(false);
    setRoomCode('');
  };

  if (inCall) {
    return (
      <View style={styles.container}>
        <View style={styles.callHeader}>
          <Text style={styles.callTitle}>{t('video.title') || 'Video Call'}</Text>
          <Text style={styles.roomCode}>Room: {roomCode}</Text>
        </View>
        
        {/* Dummy Video Call Interface */}
        <View style={styles.videoContainer}>
          {/* Main Video View (Doctor/Other Person) */}
          <View style={styles.mainVideoView}>
            <View style={styles.videoPlaceholder}>
              <Text style={styles.videoPlaceholderText}>📹</Text>
              <Text style={styles.videoPlaceholderLabel}>Doctor's Video</Text>
              <Text style={styles.videoStatus}>Connected</Text>
            </View>
          </View>
          
          {/* Self Video View (Small Picture-in-Picture) */}
          <View style={styles.selfVideoView}>
            <View style={styles.selfVideoPlaceholder}>
              <Text style={styles.selfVideoText}>You</Text>
            </View>
          </View>
        </View>
        
        {/* Call Controls */}
        <View style={styles.callControls}>
          <View style={styles.controlsRow}>
            <TouchableOpacity 
              style={[styles.controlButton, styles.muteButton]}
              onPress={() => alert('Mute/Unmute')}
            >
              <Text style={styles.controlIcon}>🎤</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.controlButton, styles.videoButton]}
              onPress={() => alert('Video On/Off')}
            >
              <Text style={styles.controlIcon}>📹</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.controlButton, styles.speakerButton]}
              onPress={() => alert('Speaker On/Off')}
            >
              <Text style={styles.controlIcon}>🔊</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.controlButton, styles.endCallButton]}
              onPress={endCall}
            >
              <Text style={styles.controlIcon}>📞</Text>
            </TouchableOpacity>
          </View>
          
          <Button
            title={t('video.end_call') || 'End Call'}
            onPress={endCall}
            variant="secondary"
            fullWidth
            style={styles.endCallButtonFull}
          />
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('video.title')}</Text>
        <Text style={styles.subtitle}>Connect with healthcare providers</Text>
      </View>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>📹 {t('video.create_room')}</Text>
        <Text style={styles.cardDescription}>
          Create a new video call room and share the code with your doctor
        </Text>
        <Button
          title={t('video.create_room')}
          onPress={createRoom}
          fullWidth
          style={styles.button}
        />
      </Card>

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
      </View>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>🔗 {t('video.join_room')}</Text>
        <Text style={styles.label}>{t('video.enter_code')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('video.room_code')}
          value={roomCode}
          onChangeText={setRoomCode}
          placeholderTextColor={colors.textDisabled}
        />
        <Button
          title={t('video.join')}
          onPress={joinRoom}
          variant="outline"
          fullWidth
          disabled={!roomCode.trim()}
          style={styles.button}
        />
      </Card>

      <Card style={styles.infoCard}>
        <Text style={styles.infoText}>
          💡 {t('video.tip') || 'Tip: Make sure you have a stable internet connection for the best video call experience.'}
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
    backgroundColor: colors.accent,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  title: {
    ...typography.h2,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.white,
    opacity: 0.9,
  },
  card: {
    margin: spacing.lg,
    marginTop: spacing.md,
  },
  cardTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  cardDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  label: {
    ...typography.body,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  input: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    marginTop: spacing.sm,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
    marginHorizontal: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginHorizontal: spacing.md,
    fontWeight: '600',
  },
  infoCard: {
    margin: spacing.lg,
    marginTop: 0,
    backgroundColor: colors.info + '10',
    borderColor: colors.info,
    borderWidth: 1,
  },
  infoText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
  },
  callHeader: {
    padding: spacing.md,
    backgroundColor: colors.accent,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  callTitle: {
    ...typography.h3,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  roomCode: {
    ...typography.bodySmall,
    color: colors.white,
    opacity: 0.9,
  },
  callControls: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  videoContainer: {
    flex: 1,
    backgroundColor: colors.textPrimary,
    position: 'relative',
  },
  mainVideoView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoPlaceholderText: {
    fontSize: 80,
    marginBottom: spacing.md,
  },
  videoPlaceholderLabel: {
    ...typography.h3,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  videoStatus: {
    ...typography.bodySmall,
    color: colors.accent,
  },
  selfVideoView: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 120,
    height: 160,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.white,
  },
  selfVideoPlaceholder: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selfVideoText: {
    ...typography.body,
    color: colors.white,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceVariant,
  },
  muteButton: {
    backgroundColor: colors.surfaceVariant,
  },
  videoButton: {
    backgroundColor: colors.surfaceVariant,
  },
  speakerButton: {
    backgroundColor: colors.surfaceVariant,
  },
  endCallButton: {
    backgroundColor: colors.error,
  },
  controlIcon: {
    fontSize: 24,
  },
  endCallButtonFull: {
    marginTop: spacing.sm,
  },
});
