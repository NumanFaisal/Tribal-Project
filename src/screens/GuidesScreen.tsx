import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { guides, Guide } from '../data/guides';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';
import Button from '../components/Button';

export default function GuidesScreen() {
  const { t, lang } = useI18n();
  const currentGuides = guides[lang] || guides.en;
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleGuidePress = (guide: Guide) => {
    setSelectedGuide(guide);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedGuide(null);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'first-aid':
        return colors.error;
      case 'common-illness':
        return colors.warning;
      case 'hygiene':
        return colors.accent;
      case 'nutrition':
        return colors.accentLight;
      case 'prevention':
        return colors.info;
      default:
        return colors.primary;
    }
  };

  const renderContent = (content: string) => {
    // Simple markdown-like parsing for headers and lists
    const lines = content.split('\n');
    return lines.map((line, index) => {
      if (line.startsWith('# ')) {
        return (
          <Text key={index} style={styles.contentHeader}>
            {line.replace('# ', '')}
          </Text>
        );
      } else if (line.startsWith('## ')) {
        return (
          <Text key={index} style={styles.contentSubHeader}>
            {line.replace('## ', '')}
          </Text>
        );
      } else if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <Text key={index} style={styles.contentBold}>
            {line.replace(/\*\*/g, '')}
          </Text>
        );
      } else if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
        return (
          <Text key={index} style={styles.contentListItem}>
            {line.trim()}
          </Text>
        );
      } else if (line.trim() === '') {
        return <View key={index} style={styles.contentSpacer} />;
      } else {
        return (
          <Text key={index} style={styles.contentText}>
            {line}
          </Text>
        );
      }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('guides.title') || 'Health Guides'}</Text>
        <Text style={styles.subtitle}>
          {t('guides.subtitle') || 'Learn about health, hygiene, and wellness'}
        </Text>
      </View>

      <FlatList
        data={currentGuides}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleGuidePress(item)}>
            <Card style={styles.guideCard}>
              <View style={styles.guideHeader}>
                <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) + '20' }]}>
                  <Text style={[styles.categoryText, { color: getCategoryColor(item.category) }]}>
                    {item.category.replace('-', ' ').toUpperCase()}
                  </Text>
                </View>
              </View>
              <Text style={styles.guideTitle}>{item.title}</Text>
              <Text style={styles.guidePreview} numberOfLines={2}>
                {item.content.split('\n').filter(l => l.trim() && !l.startsWith('#')).slice(0, 2).join(' ')}
              </Text>
              <Text style={styles.readMore}>Tap to read more →</Text>
            </Card>
          </TouchableOpacity>
        )}
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{selectedGuide?.title}</Text>
            <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalContent} contentContainerStyle={styles.modalContentContainer}>
            {selectedGuide && (
              <View style={styles.guideContent}>
                {renderContent(selectedGuide.content)}
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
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
    backgroundColor: colors.primary,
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
  listContent: {
    padding: spacing.md,
  },
  guideCard: {
    marginBottom: spacing.md,
  },
  guideHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  categoryText: {
    ...typography.caption,
    fontWeight: '600',
  },
  guideTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  guidePreview: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    lineHeight: 20,
  },
  readMore: {
    ...typography.caption,
    color: colors.primary,
    marginTop: spacing.xs,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: spacing.xl,
    backgroundColor: colors.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    ...typography.h2,
    color: colors.white,
    flex: 1,
    marginRight: spacing.md,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.round,
    backgroundColor: colors.white + '30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: colors.white,
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
  },
  modalContentContainer: {
    padding: spacing.lg,
  },
  guideContent: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
  },
  contentHeader: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  contentSubHeader: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  contentBold: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  contentText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.sm,
  },
  contentListItem: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.xs,
    marginLeft: spacing.sm,
  },
  contentSpacer: {
    height: spacing.sm,
  },
});
