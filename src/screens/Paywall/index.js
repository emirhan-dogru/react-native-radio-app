import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Linking,
  ActivityIndicator,
} from 'react-native';
import Purchases from 'react-native-purchases';
import PaymentItem from '../../components/paywall';
import style from './styles';
import {API_KEY} from '../../constants';
import MIcon from 'react-native-vector-icons/MaterialIcons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';

/*
 An example paywall that uses the current offering.
 */
const PaywallScreen = ({route}) => {
  // - State for all available package
  const [packages, setPackages] = useState([]);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();

  // - State for displaying an overlay view
  const [isPurchasing, setIsPurchasing] = useState(false);

  const goBack = () => {
    const TabbarRef = route.params?.TabbarRef;
    console.log(TabbarRef);
    if (TabbarRef) {
      navigation.navigate('HomeIndex');
    } else {
      navigation.goBack();
    }
  };

  useEffect(() => {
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
        Alert.alert('Error getting offers', e.message);
        navigation.goBack();
      }
    };

    getPackages();
  }, []);

  const openTerms = () => {
    const PrivacyWebURL = `https://testapi.tracya.com.tr/terms/${i18n.language}/`;
    Linking.openURL(PrivacyWebURL);
  };

  const dateHesapla = number => {
    const today = new Date();
    const specifiedDate = new Date(today);
    specifiedDate.setDate(specifiedDate.getDate() + number);

    const day = specifiedDate.getDate();
    const monthNames =
      i18n.language === 'en'
        ? [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
          ]
        : [
            'Oca',
            'Şub',
            'Mar',
            'Nis',
            'May',
            'Haz',
            'Tem',
            'Ağu',
            'Eyl',
            'Eki',
            'Kas',
            'Ara',
          ];
    const month = monthNames[specifiedDate.getMonth()];
    const year = specifiedDate.getFullYear();

    return `${day} ${month} ${year}`;
  };

  return (
    <>
      {packages.length < 1 ? (
        <View style={style.loadingContent}>
          <ActivityIndicator size={50} color={'#FF8F00'} />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          <View style={style.content}>
            <View style={style.header}>
              <Image
                style={style.logo}
                source={require('../../../assets/logo/image.png')}
              />
              <Text style={style.logoDescription}>RadioFm Premium</Text>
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
                    <MCIcon name="sleep" style={style.PropertyIcon} />
                  </View>
                  <View style={style.PropertyLeft}>
                    <Text style={style.PropertyTitle}>
                      {t('pay.propertyTitle2')}
                    </Text>
                    <Text style={style.PropertyDescription}>
                      {t('pay.PropertyDescription2')}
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
              </View>
              <View style={style.seperatorContent}>
                <View style={style.choosePlanSeperator}></View>
                <Text style={style.seperatorText}>
                  {t('pay.seperatorText')}
                </Text>
              </View>
              <View style={style.planContent}>
                <FlatList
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
                          {dateHesapla(3)}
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
                          {dateHesapla(4)}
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
                <Pressable style={style.BottomTermsContent} onPress={openTerms}>
                  <Text style={style.BottomTermsTitle}>
                    {t('pay.BottomTermsTitle')}
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </ScrollView>
      )}
    </>
  );
};

export default PaywallScreen;
