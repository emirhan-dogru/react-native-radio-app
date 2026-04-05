import React, {useCallback} from 'react';
import {
  View,
  Text,
  Pressable,
  Modal,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@shared/theme/useTheme';
import {useSleepTimerStore} from '../store/sleepTimerStore';
import {formatDuration} from '@shared/utils/formatters';

interface SleepTimerModalProps {
  visible: boolean;
  onClose: () => void;
}

const TIMER_OPTIONS = [5, 10, 15, 30, 45, 60, 90, 120];

export function SleepTimerModal({visible, onClose}: SleepTimerModalProps) {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const isActive = useSleepTimerStore(s => s.isActive);
  const remainingSeconds = useSleepTimerStore(s => s.remainingSeconds);
  const startTimer = useSleepTimerStore(s => s.startTimer);
  const addTime = useSleepTimerStore(s => s.addTime);
  const cancelTimer = useSleepTimerStore(s => s.cancelTimer);

  const handleSelect = useCallback(
    (minutes: number) => {
      startTimer(minutes);
      onClose();
    },
    [startTimer, onClose],
  );

  const handleAddTime = useCallback(
    (minutes: number) => {
      addTime(minutes);
    },
    [addTime],
  );

  const handleCancel = useCallback(() => {
    cancelTimer();
    onClose();
  }, [cancelTimer, onClose]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[styles.sheet, {backgroundColor: theme.colors.surface}]}
          onPress={e => e.stopPropagation()}>
          {/* Handle */}
          <View style={[styles.handle, {backgroundColor: theme.colors.border}]} />

          {/* Title */}
          <Text style={[styles.title, {color: theme.colors.text}]}>
            {t('sleepTimer.title')}
          </Text>

          {isActive ? (
            <View style={styles.activeContainer}>
              <Text style={[styles.remaining, {color: theme.colors.primary}]}>
                {formatDuration(remainingSeconds)}
              </Text>
              <Text style={[styles.remainingLabel, {color: theme.colors.textSecondary}]}>
                {t('sleepTimer.remaining')}
              </Text>

              <View style={styles.addRow}>
                <Pressable
                  onPress={() => handleAddTime(5)}
                  style={[styles.addButton, {backgroundColor: theme.colors.primaryLight}]}>
                  <Text style={[styles.addText, {color: theme.colors.primary}]}>
                    {t('sleepTimer.addMinutes', {count: 5})}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => handleAddTime(10)}
                  style={[styles.addButton, {backgroundColor: theme.colors.primaryLight}]}>
                  <Text style={[styles.addText, {color: theme.colors.primary}]}>
                    {t('sleepTimer.addMinutes', {count: 10})}
                  </Text>
                </Pressable>
              </View>

              <Pressable onPress={handleCancel} style={styles.cancelButton}>
                <Icon name="close-circle-outline" size={20} color="#EF4444" />
                <Text style={styles.cancelText}>{t('sleepTimer.cancel')}</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.grid}>
              {TIMER_OPTIONS.map(minutes => (
                <Pressable
                  key={minutes}
                  onPress={() => handleSelect(minutes)}
                  style={[styles.optionButton, {backgroundColor: theme.colors.surfaceVariant}]}>
                  <Text style={[styles.optionMinutes, {color: theme.colors.text}]}>
                    {minutes}
                  </Text>
                  <Text style={[styles.optionLabel, {color: theme.colors.textSecondary}]}>
                    min
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 12,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
  },
  activeContainer: {
    alignItems: 'center',
  },
  remaining: {
    fontSize: 48,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  remainingLabel: {
    fontSize: 14,
    marginTop: 4,
    marginBottom: 24,
  },
  addRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  addButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  addText: {
    fontSize: 14,
    fontWeight: '600',
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  cancelText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  optionButton: {
    width: 72,
    height: 72,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionMinutes: {
    fontSize: 22,
    fontWeight: '700',
  },
  optionLabel: {
    fontSize: 11,
    marginTop: 2,
  },
});
