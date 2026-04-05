import {
  initConnection,
  endConnection,
  fetchProducts,
  requestPurchase,
  getAvailablePurchases,
  purchaseUpdatedListener,
  purchaseErrorListener,
  finishTransaction,
  type Purchase,
  type EventSubscription,
  type ProductOrSubscription,
} from 'react-native-iap';
import {usePremiumStore} from '../store/premiumStore';

const SUBSCRIPTION_SKUS = ['radiofm_premium', 'radiofm_premium_subs_024'];

export interface IAPProduct {
  productId: string;
  title: string;
  description: string;
  localizedPrice: string;
}

function mapProduct(product: ProductOrSubscription): IAPProduct {
  return {
    productId: product.id,
    title: product.title,
    description: product.description,
    localizedPrice: product.displayPrice,
  };
}

class IAPService {
  private purchaseUpdateSub: EventSubscription | null = null;
  private purchaseErrorSub: EventSubscription | null = null;
  private initialized = false;
  private purchasing = false;
  private connectionFailed = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      await initConnection();

      this.purchaseUpdateSub = purchaseUpdatedListener(
        async (purchase: Purchase) => {
          try {
            await finishTransaction({purchase, isConsumable: false});
            usePremiumStore.getState().setPremium(true);
          } catch (error) {
            if (__DEV__) console.error('Purchase finish error:', error);
          }
        },
      );

      this.purchaseErrorSub = purchaseErrorListener(error => {
        if (__DEV__ && this.purchasing) {
          console.warn('Purchase error:', error);
        }
      });

      this.initialized = true;
    } catch (error) {
      // Billing bağlantısı kurulamadı - emülatör veya Play Store eksik
      this.connectionFailed = true;
      this.initialized = true;
      if (__DEV__) {
        console.log('IAP: Billing bağlantısı kurulamadı (emülatör veya Play Store yok)');
      }
    }
  }

  async getProducts(): Promise<IAPProduct[]> {
    // Bağlantı başarısızsa boş liste döndür
    if (this.connectionFailed) {
      return [];
    }

    try {
      const products = await fetchProducts({
        skus: SUBSCRIPTION_SKUS,
        type: 'subs',
      });
      return (products ?? []).map(mapProduct);
    } catch (error) {
      // Hata durumunda sessizce boş döndür
      return [];
    }
  }

  async subscribe(productId: string): Promise<void> {
    // Bağlantı başarısızsa atla
    if (this.connectionFailed) {
      if (__DEV__) console.log('IAP: Satın alma atlandı (bağlantı yok)');
      return;
    }

    this.purchasing = true;
    try {
      await requestPurchase({
        type: 'subs',
        request: {android: {skus: [productId]}},
      });
    } catch (error) {
      if (__DEV__) console.warn('subscribe error:', error);
      throw error;
    } finally {
      this.purchasing = false;
    }
  }

  async restorePurchases(): Promise<boolean> {
    // Bağlantı başarısızsa false döndür
    if (this.connectionFailed) {
      return false;
    }

    try {
      const purchases = await getAvailablePurchases();
      const hasActive = (purchases ?? []).some(p =>
        SUBSCRIPTION_SKUS.includes(p.productId),
      );
      if (hasActive) {
        usePremiumStore.getState().setPremium(true);
      }
      return hasActive;
    } catch (error) {
      return false;
    }
  }

  destroy(): void {
    this.purchaseUpdateSub?.remove();
    this.purchaseErrorSub?.remove();
    endConnection();
    this.initialized = false;
  }
}

export const iapService = new IAPService();
