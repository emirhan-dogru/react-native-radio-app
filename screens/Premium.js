import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Linking,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
  BackHandler,
} from 'react-native';
import Purchases from 'react-native-purchases';
import PaymentItem from '../components/Premium/PayItem';
import {API_KEY, OpenTerms} from '../env';
import MIcon from 'react-native-vector-icons/MaterialIcons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {useTranslation} from 'react-i18next';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import ConnectionModal from '../components/shared/ConnectionModal';
import { PremiumStore } from '../store/Premium';
import { Color, FontFamily } from '../GlobalStyles';
import { observer, inject } from 'mobx-react';
import { PlayerStore } from '../store/Player';

/*
 An example paywall that uses the current offering.
 */
const PaywallScreen = ({ThemeStore}) => {
  // - State for all available package
  const {t, i18n} = useTranslation();
  const [packages, setPackages] = useState([]);
  const navigation = useNavigation();
  const { currentMode } = ThemeStore;
  const premium = PremiumStore.premium;

  // - State for displaying an overlay view
  const [isPurchasing, setIsPurchasing] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      
      PlayerStore.hideBar();

      return () => {
      };
    }, []),
  );

  useEffect(() => {
    const backAction = () => {
      goBack()
      return true; // Geri tuşunu durdurur, eğer false döndürülürse varsayılan geri işlevi çalışır.
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove(); // Bileşen kaldırıldığında dinleyiciyi temizler
  }, []);

  const goBack = () => {
    navigation.navigate('Home');
  };

  useEffect(() => {
   
    if (premium) {
      navigation.navigate('Home');
    }

    // Get current available packagesc
    Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
    Purchases.configure({
      apiKey: API_KEY,
      appUserID: null,
      observerMode: false,
      useAmazon: false,
    });

    const getPackages = async () => {
      try {
        const offerings = await Purchases.getOfferings();
        if (
          offerings.current !== null &&
          offerings.current.availablePackages.length !== 0
        ) {
          setPackages(offerings.current.availablePackages);
        }
      } catch (e) {
        console.log('Error getting offers ' + e.message);
        navigation.goBack();
      }
    };

    getPackages();
  }, []);


  const dateHesapla = number => {
    const today = new Date();
    today.setDate(today.getDate() + number);
    const year = today.getFullYear();
    const month_i = (today.getMonth() + 1).toString().padStart(2, '0');
    const month = t('mounths.' + month_i)
    const day = today.getDate().toString().padStart(2, '0');

    return `${day} ${month} ${year}`;
  };

  const style = StyleSheet.create({
    loadingContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: currentMode === 'light' ? '#fff' : '#111B21',
    },
    content: {
      marginTop: 15
    },
    header: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      height: 210,
    },
    header_background: {
      position: 'absolute',
      resizeMode: 'contain',
    },
    logo: {
      width: 40,
      height: 40,
      marginTop: 60,
      marginBottom: 20,
      backgroundColor: Color.primaryColor,
      paddingTop: 45,
      paddingHorizontal: 45,
      paddingBottom: 45,
      borderRadius: 10,
    },
    logoDescription: {
      fontFamily: FontFamily.textMBold,
      fontSize: 21,
      color: currentMode === 'light' ? '#000' : '#fff',
      marginBottom: 30,
    },
    closeBtn: {
      position: 'absolute',
      top: 10,
      right: 10,
    },
    close_icon: {
      padding: 5,
      borderRadius: 100,
      fontSize: 20,
      backgroundColor: '#ccc',
      color: currentMode === 'light' && '#000',
      opacity: 0.5,
    },
    body: {
      backgroundColor: currentMode === 'light' ? '#fafafa' : '#222E35',
      height: '100%',
    },
    PropertyContent: {
      paddingBottom: 30,
    },
    PropertyContentItem: {
      paddingTop: 15,
      paddingBottom: 20,
      paddingHorizontal: 10,
      flexDirection: 'row',
    },
    PropertyRight: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
    },
    PropertyIcon: {
      borderRadius: 100,
      borderColor: Color.primaryColor,
      borderWidth: 2,
      fontSize: 19,
      color: Color.primaryColor,
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      paddingTop: 5,
      paddingHorizontal: 3,
    },
    PropertyIconNoVisual: {
      fontSize: 30,
      color: Color.primaryColor,
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
    },
    PropertyLeft: {
      paddingLeft: 15,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    PropertyTitle: {
    //  fontFamily: FontFamily.circularStd,
      fontSize: 19,
      fontWeight: '600',
      color: currentMode === 'light' ? '#000' : '#fff',
    },
    PropertyDescription: {
     // fontFamily: FontFamily.textSRegular,
      fontSize: 13,
      color: currentMode === 'light' ? '#0007' : '#fff',
    },
    choosePlanSeperator: {
      borderWidth: 0.591,
      borderColor: currentMode === 'light' ? '#e9e9e9' : '#fff',
      position: 'absolute',
      left: 0,
      right: 0,
      top: 13,
    },
    seperatorContent: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 20,
    },
    seperatorText: {
      textAlign: 'center',
      backgroundColor: currentMode === 'light' ? '#e9e9e9' : '#8696a0',
      color: currentMode === 'light' ? 'gray' : '#d1d7db',
      width: '25%',
      borderRadius: 5,
      padding: 3,
    },
    planItem: {
      width: '100%',
    },
    planStep: {
      marginHorizontal: 10,
      marginTop: 40,
    },

    planStepheaderTitle: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      paddingVertical: 10,
      backgroundColor: currentMode === 'light' ? '#e9e9e9' : '#696d78',
      color: currentMode === 'light' ? 'gray' : '#fff',
     // fontFamily: FontFamily.textSRegular,
      fontSize: 19,
      borderTopLeftRadius: 5,
      borderTopRightRadius: 5,
    },
    planStepBody: {
      backgroundColor: currentMode === 'light' ? '#fff' : '#424242',
      borderWidth: 1,
      borderColor: currentMode === 'light' ? '#e9e9e9' : '#696d78',
      borderBottomLeftRadius: 5,
      borderBottomRightRadius: 5,
      marginBottom: 10,

      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,

      elevation: 1,
    },
    planStepContent: {
      marginTop: 20,
      paddingHorizontal: 10,
    },
    planStepContentItem: {
      flexDirection: 'row',
      marginBottom: 40,
    },
    planStepContentEndItem: {
      flexDirection: 'row',
      marginBottom: 30,
    },
    planStepRight: {
      borderRadius: 100,
      borderColor: Color.disabledColor,
      borderWidth: 3,
      fontSize: 19,
      color: '#fff',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',

      backgroundColor: Color.primaryColor,
      height: 30,
      width: 30,
    },
    planStepLeft: {
      paddingLeft: 10,
      paddingRight: 35,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    planStepSeperator: {
      top: 27,
      position: 'absolute',
      borderWidth: 1.3,
      height: 78,
      borderColor: currentMode === 'light' ? '#e9e9e9' : '#fff',
    },

    planStepIcon: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      fontSize: 15,
      fontWeight: 'bold',
      color: '#fff',
    },
    planStepTitle: {
     // fontFamily: FontFamily.circularStd,
      fontSize: 19,
      color: currentMode === 'light' ? 'gray' : '#d1d7db',
    },
    planStepDescription: {
    //  fontFamily: FontFamily.textSRegular,
      fontSize: 13,
      marginTop: 5,
      color: currentMode === 'light' ? 'gray' : '#d1d7db',
    },

    BottomContent: {
      paddingTop: 20,
      paddingHorizontal: 10,
      paddingBottom: 20,
    },
    BottomDescription: {
      color: currentMode === 'light' ? 'gray' : '#d1d7db',
      textAlign: 'justify',
      fontFamily: FontFamily.circularStd,
      fontSize: 13,
    },
    BottomTermsContent: {
      paddingTop: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    BottomTermsTitle: {
      color: currentMode === 'light' ? 'gray' : '#d1d7db',
      textAlign: 'justify',
      fontFamily: FontFamily.circularStd,
      fontSize: 15,
      textDecorationLine: 'underline',
    },
  });

  return (
    <>
    <StatusBar
            backgroundColor={currentMode === 'light' ? Color.statusBarPrimaryColor : '#222E35'}
            barStyle={'light-content'}
          />
      {packages.length < 1 ? (
        <View style={style.loadingContent}>
          <ActivityIndicator size={50} color={Color.googleİndicatorColor} />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          <View style={style.content}>
            <View style={style.header}>
            {currentMode === 'light' ? (
                <Image
                  style={style.header_background}
                  source={require('../assets/pay_bg_light.jpg')}
                />
              ) : (
                <Image
                  style={style.header_background}
                  source={require('../assets/pay_bg_dark.jpg')}
                />
              )}

              <Image
                style={style.logo}
                source={require('../assets/logo.png')}
              />

              <Text style={style.logoDescription}>{t('settings.premium_btn') }</Text>
              <Pressable
                onPress={goBack}
                style={style.closeBtn}
                android_ripple={{color: '#ccc', borderless: true}}>
                <MIcon name={'close'} style={style.close_icon} />
              </Pressable>
            </View>
            <View style={style.body}>
              <View style={style.PropertyContent}>
                <View style={style.PropertyContentItem}>
                  <View style={style.PropertyRight}>
                    <FeatherIcon name="check" style={style.PropertyIcon} />
                  </View>
                  <View style={style.PropertyLeft}>
                    <Text style={style.PropertyTitle}>
                      {t('pay.propertyTitle1')}
                    </Text>
                  </View>
                </View>
                <View style={style.PropertyContentItem}>
                  <View style={style.PropertyRight}>
                    <MCIcon name="speedometer" style={style.PropertyIconNoVisual} />
                  </View>
                  <View style={style.PropertyLeft}>
                    <Text style={style.PropertyTitle}>
                      {t('pay.propertyTitle2')}
                    </Text>
                  </View>
                </View>
                <View style={style.PropertyContentItem}>
                  <View style={style.PropertyRight}>
                  <MIcon
                      name="do-not-disturb"
                      style={style.PropertyIconNoVisual}
                    />
                  </View>
                  <View style={style.PropertyLeft}>
                    <Text style={style.PropertyTitle}>
                      {t('pay.propertyTitle3')}
                    </Text>
                    <Text style={style.PropertyDescription}>
                      {t('pay.PropertyDescription3')}
                    </Text>
                  </View>
                </View>
                <View style={style.PropertyContentItem}>
                  <View style={style.PropertyRight}>
                    <MCIcon
                      name="cellphone-nfc"
                      style={style.PropertyIconNoVisual}
                    />
                  </View>
                  <View style={style.PropertyLeft}>
                    <Text style={style.PropertyTitle}>
                      {t('pay.propertyTitle4')}
                    </Text>
                    <Text style={style.PropertyDescription}>
                      {t('pay.PropertyDescription4')}
                    </Text>
                  </View>
                </View>
                <View style={style.PropertyContentItem}>
                  <View style={style.PropertyRight}>
                    <MIcon
                      name="support-agent"
                      style={style.PropertyIconNoVisual}
                    />
                  </View>
                  <View style={style.PropertyLeft}>
                    <Text style={style.PropertyTitle}>
                      {t('pay.propertyTitle5')}
                    </Text>
                    <Text style={style.PropertyDescription}>
                      {t('pay.PropertyDescription5')}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={style.seperatorContent}>
                <View style={style.choosePlanSeperator}></View>
                <Text style={style.seperatorText}>
                  {t('pay.seperatorText')}
                </Text>
              </View>
              <View style={style.planContent}>
                <FlatList
                scrollEnabled={false}
                  data={packages}
                  renderItem={({item}) => (
                    <PaymentItem
                      purchasePackage={item}
                      setIsPurchasing={setIsPurchasing}
                    />
                  )}
                  keyExtractor={item => item.identifier}
                  numColumns={2}
                  style={style.planItem}
                />
              </View>

              <View style={style.planStep}>
                <View style={style.planStepheader}>
                  <Text style={style.planStepheaderTitle}>
                    {t('pay.planStepheaderTitle')}
                  </Text>
                </View>
                <View style={style.planStepBody}>
                  <View style={style.planStepContent}>
                    <View style={style.planStepContentItem}>
                      <View style={style.planStepRight}>
                        <View style={style.planStepSeperator}></View>
                        <Text style={style.planStepIcon}>1</Text>
                      </View>
                      <View style={style.planStepLeft}>
                        <Text style={style.planStepTitle}>
                          {t('pay.planStepTitle1')}
                        </Text>
                        <Text style={style.planStepDescription}>
                          {t('pay.planStepDescription1')}
                        </Text>
                      </View>
                    </View>
                    <View style={style.planStepContentItem}>
                      <View style={style.planStepRight}>
                        <View style={style.planStepSeperator}></View>
                        <Text style={style.planStepIcon}>2</Text>
                      </View>
                      <View style={style.planStepLeft}>
                        <Text style={style.planStepTitle}>
                          {dateHesapla(7)}
                        </Text>
                        <Text style={style.planStepDescription}>
                          {t('pay.planStepDescription2')}
                        </Text>
                      </View>
                    </View>
                    <View style={style.planStepContentEndItem}>
                      <View style={style.planStepRight}>
                        <Text style={style.planStepIcon}>3</Text>
                      </View>
                      <View style={style.planStepLeft}>
                        <Text style={style.planStepTitle}>
                          {dateHesapla(8)}
                        </Text>
                        <Text style={style.planStepDescription}>
                          {t('pay.planStepDescription3')}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              <View style={style.BottomContent}>
                <View style={style.BottomDescriptionContent}>
                  <Text style={style.BottomDescription}>
                    {t('pay.BottomDescription')}
                  </Text>
                </View>
                <Pressable style={style.BottomTermsContent} onPress={() =>OpenTerms(i18n.language)}>
                  <Text style={style.BottomTermsTitle}>
                    {t('pay.BottomTermsTitle')}
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
          <ConnectionModal />
        </ScrollView>
      )}
       <ConnectionModal />
    </>
  );
};

export default inject(
  'ThemeStore',
)(observer(PaywallScreen));
