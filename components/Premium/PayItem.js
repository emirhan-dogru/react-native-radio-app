import React from 'react';
import {View, Text, Pressable, Alert, StyleSheet, ToastAndroid} from 'react-native';
import Purchases from 'react-native-purchases';
import {useNavigation} from '@react-navigation/native';
import {ENTITLEMENT_ID} from '../../env';
import {useTranslation} from 'react-i18next';
import { PremiumStore } from "../../store/Premium";
import { FontFamily, FontSize } from '../../GlobalStyles';
import { ThemeStore } from '../../store/Theme';

const PayItem = ({purchasePackage, setIsPurchasing}) => {
  const {
    product: {title, description, priceString, price},
    packageType,
  } = purchasePackage;

  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const {currentMode} = ThemeStore;

  const onSelection = async () => {
    // setIsPurchasing(true);

    try {
      const purchaseMade = await Purchases.purchasePackage(purchasePackage);

      if (
        typeof purchaseMade.customerInfo.entitlements.active[ENTITLEMENT_ID] !==
        'undefined'
      ) {
        PremiumStore.setPremium(true);
        ToastAndroid.showWithGravity(t('pay.paySuccess'), ToastAndroid.LONG, ToastAndroid.BOTTOM);
        navigation.navigate('HomeStack');
      }
    } catch (e) {
      if (!e.userCancelled) {
        Alert.alert('Error purchasing package', e.message);
      }
      // } finally {
      //   setIsPurchasing(false);
    }
  };

  const style = StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      marginHorizontal: 10,
      borderColor:
        packageType === 'ANNUAL'
          ? '#000'
          : currentMode === 'light'
          ? '#e9e9e9'
          : '#d1d7db',
      borderWidth: 2,
      borderRadius: 5,
    },
    header: {
      backgroundColor:
        packageType === 'ANNUAL'
          ? '#000'
          : currentMode === 'light'
          ? '#fff'
          : '#2a3942',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 5,
      textAlign: 'center',
    },
    headerTitle: {
      // fontSize : FontSize.size_smi_5,
      //fontFamily: FontFamily.circularStd,
      color:
        packageType === 'ANNUAL'
          ? '#fff'
          : currentMode === 'light'
          ? '#fff'
          : '#2a3942',
    },

    body: {
      backgroundColor:
        packageType === 'ANNUAL'
          ? '#2282bf'
          : currentMode === 'light'
          ? '#fff'
          : '#2a3942',
    },
    content: {
      paddingTop: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },
    price: {
     // fontFamily: FontFamily.circularStd,
      fontSize: 35,
      color:
        packageType === 'ANNUAL'
          ? '#fff'
          : currentMode === 'light'
          ? 'gray'
          : '#d1d7db',
    },
    packageType: {
      //fontFamily: FontFamily.circularStd,
      paddingVertical: 2,
      color:
        packageType === 'ANNUAL'
          ? '#fff'
          : currentMode === 'light'
          ? 'gray'
          : '#d1d7db',
    },
    packageStatus: {
      //fontFamily: FontFamily.circularStd,
      paddingVertical: 2,
      color:
        packageType === 'ANNUAL'
          ? '#fff'
          : currentMode === 'light'
          ? 'gray'
          : '#d1d7db',
    },
    btnContent: {
      marginTop: 40,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor:
        packageType === 'ANNUAL'
          ? '#fff'
          : currentMode === 'light'
          ? '#e9e9e9'
          : '#8696a0',
      marginHorizontal: 10,
      marginBottom: 10,
      borderRadius: 5,
    },
    btn: {},
    btnText: {
     // fontFamily : FontFamily.circularStd,
      fontSize: 17,
      color:
        packageType === 'ANNUAL'
          ? '#000'
          : currentMode === 'light'
          ? 'gray'
          : '#d1d7db',
      paddingVertical: 5,
    },
  });

  return (
    <Pressable onPress={onSelection} style={style.container}>
      <View style={style.header}>
        <Text style={style.headerTitle}>{t('pay.payItemDiscount')}</Text>
      </View>

      <View style={style.body}>
        <View style={style.content}>
          <Text style={style.price}>{priceString}</Text>
          <Text style={style.packageType}>
            {packageType === 'ANNUAL'
              ? t('pay.annualType')
              : t('pay.mouthlyType')}
          </Text>
          <Text style={style.packageStatus}>
            ({priceString.charAt(0)}
            {packageType === 'ANNUAL'
              ? (price / 12).toFixed(2) + '/' + t('pay.moutlyPrice')
              : (price * 12).toFixed(2) + '/' + t('pay.yearlyPrice')}
            )
          </Text>
        </View>

        <View style={style.btnContent}>
          <Pressable style={style.btn} onPress={onSelection}>
            <Text style={style.btnText}>{t('pay.paymentBtn')}</Text>
          </Pressable>
        </View>
      </View>

      {/* <View style={styles.left}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.terms}>{description}</Text>
      </View>
      <Text style={styles.title}>{priceString}</Text> */}
    </Pressable>
  );
};


export default PayItem;
