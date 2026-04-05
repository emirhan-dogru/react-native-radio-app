import React, {useCallback} from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {useTheme} from '@shared/theme/useTheme';
import type {ThemeMode} from '@shared/theme/ThemeContext';

const MODES: Array<{mode: ThemeMode; icon: string; labelKey: string}> = [
  {mode: 'system', icon: 'phone-portrait-outline', labelKey: 'theme.system'},
  {mode: 'light', icon: 'sunny-outline', labelKey: 'theme.light'},
  {mode: 'dark', icon: 'moon-outline', labelKey: 'theme.dark'},
];

export function ThemePickerScreen() {
  const {theme, themeMode, setThemeMode} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const handleSelect = useCallback(
    (mode: ThemeMode) => {
      setThemeMode(mode);
    },
    [setThemeMode],
  );

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={16}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
          {t('settings.theme')}
        </Text>
        <View style={{width: 24}} />
      </View>

      <View style={[styles.card, {backgroundColor: theme.colors.surface}]}>
        {MODES.map(({mode, icon, labelKey}) => {
          const isActive = themeMode === mode;
          return (
            <Pressable
              key={mode}
              onPress={() => handleSelect(mode)}
              style={[styles.row, {borderBottomColor: theme.colors.borderLight}]}>
              <View style={[styles.iconBox, {backgroundColor: theme.colors.primaryLight}]}>
                <Icon name={icon} size={20} color={theme.colors.primary} />
              </View>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                {t(labelKey)}
              </Text>
              {isActive && (
                <Icon name="checkmark" size={22} color={theme.colors.primary} />
              )}
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
});
