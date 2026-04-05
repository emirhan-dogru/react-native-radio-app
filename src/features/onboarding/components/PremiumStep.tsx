import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@shared/theme/useTheme';

const FEATURES = [
  {icon: 'play-circle-outline', key: 'feature1'},
  {icon: 'ban-outline', key: 'feature2'},
  {icon: 'moon-outline', key: 'feature3'},
  {icon: 'globe-outline', key: 'feature4'},
  {icon: 'tv-outline', key: 'feature5'},
] as const;

interface PremiumStepProps {
  onSubscribe: () => void;
  onSkip: () => void;
  onBack: () => void;
}

export function PremiumStep({onSubscribe, onSkip, onBack}: PremiumStepProps) {
  const {theme} = useTheme();
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={16} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </Pressable>
        <Pressable onPress={onSkip} hitSlop={16}>
          <Text style={[styles.skipText, {color: theme.colors.textSecondary}]}>
            {t('onboarding.skip')}
          </Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.diamondContainer}>
            <Icon name="diamond" size={48} color="#fff" />
          </View>
          <Text style={[styles.heroTitle, {color: theme.colors.text}]}>
            {t('onboarding.unlockPremium')}
          </Text>
          <Text style={[styles.heroSubtitle, {color: theme.colors.textSecondary}]}>
            {t('onboarding.premiumDesc')}
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {FEATURES.map(({icon, key}) => (
            <View
              key={key}
              style={[styles.featureRow, {backgroundColor: theme.colors.surface}]}>
              <View style={[styles.featureIcon, {backgroundColor: theme.colors.primaryLight}]}>
                <Icon name={icon} size={22} color={theme.colors.primary} />
              </View>
              <View style={styles.featureText}>
                <Text style={[styles.featureName, {color: theme.colors.text}]}>
                  {t(`premium.${key}`)}
                </Text>
                <Text style={[styles.featureDesc, {color: theme.colors.textSecondary}]}>
                  {t(`premium.${key}Desc`)}
                </Text>
              </View>
              <Icon name="checkmark-circle" size={22} color="#10B981" />
            </View>
          ))}
        </View>

        {/* Special Offer Badge */}
        <View style={[styles.offerBadge, {backgroundColor: 'rgba(245, 158, 11, 0.1)'}]}>
          <Icon name="gift-outline" size={20} color="#F59E0B" />
          <Text style={[styles.offerText, {color: '#F59E0B'}]}>
            {t('onboarding.specialOffer')}
          </Text>
        </View>
      </ScrollView>

      {/* CTA Buttons */}
      <View style={styles.ctaContainer}>
        <Pressable onPress={onSubscribe} style={styles.subscribeButton}>
          <Icon name="diamond" size={20} color="#fff" />
          <Text style={styles.subscribeText}>{t('onboarding.tryPremium')}</Text>
        </Pressable>

        <Pressable onPress={onSkip} style={styles.continueButton}>
          <Text style={[styles.continueText, {color: theme.colors.textSecondary}]}>
            {t('onboarding.continueFree')}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 20,
    marginBottom: 8,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  skipText: {
    fontSize: 15,
    fontWeight: '500',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 28,
  },
  diamondContainer: {
    width: 88,
    height: 88,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    backgroundColor: '#F59E0B',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  features: {
    marginBottom: 20,
    gap: 10,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  featureText: {
    flex: 1,
  },
  featureName: {
    fontSize: 15,
    fontWeight: '600',
  },
  featureDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  offerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  offerText: {
    fontSize: 14,
    fontWeight: '600',
  },
  ctaContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    gap: 12,
  },
  subscribeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#F59E0B',
    gap: 8,
  },
  subscribeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  continueButton: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  continueText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
