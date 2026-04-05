import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, ScrollView, Pressable, StyleSheet, ActivityIndicator} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@shared/theme/useTheme';
import {usePremiumStore} from '../store/premiumStore';
import {iapService, type IAPProduct} from '../services/iapService';

const FEATURES = [
  {icon: 'play-circle-outline', key: 'feature1'},
  {icon: 'ban-outline', key: 'feature2'},
  {icon: 'moon-outline', key: 'feature3'},
  {icon: 'globe-outline', key: 'feature4'},
  {icon: 'tv-outline', key: 'feature5'},
] as const;

export function PremiumScreen() {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const isPremium = usePremiumStore(s => s.isPremium);

  const [products, setProducts] = useState<IAPProduct[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<string>('radiofm_premium_subs_024');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    iapService.getProducts().then(setProducts);
  }, []);

  useEffect(() => {
    if (isPremium) {
      navigation.goBack();
    }
  }, [isPremium, navigation]);

  const monthlyProduct = products.find(p => p.productId === 'radiofm_premium');
  const yearlyProduct = products.find(p => p.productId === 'radiofm_premium_subs_024');

  const handleSubscribe = useCallback(async () => {
    setLoading(true);
    try {
      await iapService.subscribe(selectedPlan);
    } catch {
      // Purchase error handled by listener
    } finally {
      setLoading(false);
    }
  }, [selectedPlan]);

  const handleRestore = useCallback(async () => {
    setLoading(true);
    try {
      const restored = await iapService.restorePurchases();
      if (restored) {
        navigation.goBack();
      }
    } catch {
      // Error handled in service
    } finally {
      setLoading(false);
    }
  }, [navigation]);

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={16}>
          <Icon name="close" size={28} color={theme.colors.text} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.diamondContainer}>
            <Icon name="diamond" size={48} color="#F59E0B" />
          </View>
          <Text style={[styles.heroTitle, {color: theme.colors.text}]}>
            {t('premium.title')}
          </Text>
          <Text style={[styles.heroSubtitle, {color: theme.colors.textSecondary}]}>
            {t('premium.subtitle')}
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {FEATURES.map(({icon, key}) => (
            <View key={key} style={styles.featureRow}>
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
            </View>
          ))}
        </View>

        {/* Plan Cards */}
        <View style={styles.plans}>
          <Pressable
            onPress={() => setSelectedPlan('radiofm_premium')}
            style={[
              styles.planCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: selectedPlan === 'radiofm_premium' ? theme.colors.primary : theme.colors.border,
              },
            ]}>
            <Text style={[styles.planName, {color: theme.colors.text}]}>
              {t('premium.monthly')}
            </Text>
            <Text style={[styles.planPrice, {color: theme.colors.text}]}>
              {monthlyProduct?.localizedPrice ?? '$2.99'}
            </Text>
            <Text style={[styles.planPeriod, {color: theme.colors.textSecondary}]}>/month</Text>
          </Pressable>
          <Pressable
            onPress={() => setSelectedPlan('radiofm_premium_subs_024')}
            style={[
              styles.planCard,
              {
                borderColor: selectedPlan === 'radiofm_premium_subs_024' ? theme.colors.primary : theme.colors.border,
              },
            ]}>
            <View style={[styles.bestValue, {backgroundColor: theme.colors.primary}]}>
              <Text style={styles.bestValueText}>Best Value</Text>
            </View>
            <Text style={[styles.planName, {color: theme.colors.text}]}>
              {t('premium.yearly')}
            </Text>
            <Text style={[styles.planPrice, {color: theme.colors.text}]}>
              {yearlyProduct?.localizedPrice ?? '$19.99'}
            </Text>
            <Text style={[styles.planPeriod, {color: theme.colors.textSecondary}]}>/year</Text>
          </Pressable>
        </View>

        {/* CTA */}
        <Pressable
          onPress={handleSubscribe}
          disabled={loading}
          style={[styles.subscribeButton, {backgroundColor: theme.colors.primary}]}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.subscribeText}>{t('premium.subscribe')}</Text>
          )}
        </Pressable>

        {/* Restore */}
        <Pressable onPress={handleRestore} disabled={loading} style={styles.restoreButton}>
          <Text style={[styles.restoreText, {color: theme.colors.textSecondary}]}>
            {t('premium.restore')}
          </Text>
        </Pressable>

        <Text style={[styles.termsNote, {color: theme.colors.textTertiary}]}>
          {t('premium.termsNote')}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 8,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 32,
  },
  diamondContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
  },
  heroSubtitle: {
    fontSize: 15,
    marginTop: 4,
  },
  features: {
    marginBottom: 32,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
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
    fontSize: 13,
    marginTop: 2,
  },
  plans: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  planCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 16,
    borderWidth: 2,
    position: 'relative',
  },
  bestValue: {
    position: 'absolute',
    top: -12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  bestValueText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  planName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  planPrice: {
    fontSize: 24,
    fontWeight: '700',
  },
  planPeriod: {
    fontSize: 12,
    marginTop: 2,
  },
  subscribeButton: {
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  subscribeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  restoreButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  restoreText: {
    fontSize: 14,
    fontWeight: '500',
  },
  termsNote: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 8,
    lineHeight: 16,
  },
});
