import React, {useCallback} from 'react';
import {View, Text, Pressable, FlatList, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {useTheme} from '@shared/theme/useTheme';
import {setLanguage, getSupportedLanguages} from '@shared/i18n';

const LANGUAGES = getSupportedLanguages();

export function LanguagePickerScreen() {
  const {theme} = useTheme();
  const {i18n, t} = useTranslation();
  const navigation = useNavigation();

  const handleSelect = useCallback(
    (code: string) => {
      setLanguage(code);
      navigation.goBack();
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: {code: string; name: string}}) => {
      const isActive = i18n.language === item.code;
      return (
        <Pressable
          onPress={() => handleSelect(item.code)}
          style={[styles.row, {borderBottomColor: theme.colors.borderLight}]}>
          <Text style={[styles.label, {color: theme.colors.text}]}>
            {item.name}
          </Text>
          <Text style={[styles.code, {color: theme.colors.textSecondary}]}>
            {item.code.toUpperCase()}
          </Text>
          {isActive && (
            <Icon name="checkmark" size={22} color={theme.colors.primary} />
          )}
        </Pressable>
      );
    },
    [i18n.language, theme, handleSelect],
  );

  const keyExtractor = useCallback(
    (item: {code: string}) => item.code,
    [],
  );

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={16}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
          {t('settings.language')}
        </Text>
        <View style={{width: 24}} />
      </View>

      <View style={[styles.card, {backgroundColor: theme.colors.surface, flex: 1}]}>
        <FlatList
          data={LANGUAGES}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
        />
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
  label: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  code: {
    fontSize: 12,
    marginRight: 12,
  },
});
