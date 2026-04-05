import React, {useCallback} from 'react';
import {View, Text, ScrollView, Pressable, StyleSheet, Linking} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {useTheme} from '@shared/theme/useTheme';
import {usePremiumStore} from '@features/premium/store/premiumStore';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

interface SettingsRowProps {
  icon: string;
  iconColor?: string;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showChevron?: boolean;
}

function SettingsRow({icon, iconColor, title, subtitle, onPress, showChevron = true}: SettingsRowProps) {
  const {theme} = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.row, {borderBottomColor: theme.colors.borderLight}]}>
      <View style={[styles.iconContainer, {backgroundColor: (iconColor ?? theme.colors.primary) + '15'}]}>
        <Icon name={icon} size={20} color={iconColor ?? theme.colors.primary} />
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowTitle, {color: theme.colors.text}]}>{title}</Text>
        {subtitle && <Text style={[styles.rowSubtitle, {color: theme.colors.textSecondary}]}>{subtitle}</Text>}
      </View>
      {showChevron && <Icon name="chevron-forward" size={18} color={theme.colors.textTertiary} />}
    </Pressable>
  );
}

export function SettingsScreen() {
  const {theme, themeMode} = useTheme();
  const {t, i18n} = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const isPremium = usePremiumStore(s => s.isPremium);

  const themeName = t(`theme.${themeMode}`);
  const languageName = i18n.language.toUpperCase();

  const handlePremium = useCallback(() => {
    navigation.navigate('Premium');
  }, [navigation]);

  return (
    <Screen>
      <Text style={[styles.title, {color: theme.colors.text}]}>
        {t('settings.title')}
      </Text>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Premium Banner */}
        {!isPremium && (
          <Pressable onPress={handlePremium} style={styles.premiumBanner}>
            <View style={styles.premiumContent}>
              <Icon name="diamond" size={24} color="#F59E0B" />
              <View style={styles.premiumText}>
                <Text style={styles.premiumTitle}>{t('premium.title')}</Text>
                <Text style={styles.premiumSubtitle}>{t('premium.subtitle')}</Text>
              </View>
            </View>
            <Icon name="chevron-forward" size={18} color="rgba(255,255,255,0.7)" />
          </Pressable>
        )}

        {/* Appearance */}
        <Text style={[styles.sectionTitle, {color: theme.colors.textSecondary}]}>
          {t('settings.appearance')}
        </Text>
        <View style={[styles.card, {backgroundColor: theme.colors.surface}]}>
          <SettingsRow
            icon="color-palette-outline"
            title={t('settings.theme')}
            subtitle={themeName}
            onPress={() => navigation.navigate('ThemePicker')}
          />
          <SettingsRow
            icon="language-outline"
            title={t('settings.language')}
            subtitle={languageName}
            onPress={() => navigation.navigate('LanguagePicker')}
          />
        </View>

        {/* About */}
        <Text style={[styles.sectionTitle, {color: theme.colors.textSecondary}]}>
          {t('settings.about')}
        </Text>
        <View style={[styles.card, {backgroundColor: theme.colors.surface}]}>
          <SettingsRow
            icon="star-outline"
            iconColor="#F59E0B"
            title={t('settings.rateUs')}
            onPress={() => Linking.openURL('market://details?id=com.radioapp')}
          />
          <SettingsRow
            icon="chatbubble-outline"
            title={t('settings.feedback')}
            onPress={() => Linking.openURL('mailto:support@radioapp.com?subject=Feedback')}
          />
          <SettingsRow
            icon="shield-checkmark-outline"
            title={t('settings.privacy')}
            onPress={() => navigation.navigate('Legal', {type: 'privacy'})}
          />
          <SettingsRow
            icon="document-text-outline"
            title={t('settings.terms')}
            onPress={() => navigation.navigate('Legal', {type: 'terms'})}
          />
          <SettingsRow
            icon="information-circle-outline"
            title={t('settings.version')}
            subtitle="4.0.0"
            onPress={() => {}}
            showChevron={false}
          />
        </View>

        <View style={{height: 100}} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: '700',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 24,
  },
  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  premiumText: {},
  premiumTitle: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '700',
  },
  premiumSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
    marginTop: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowContent: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  rowSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
});
