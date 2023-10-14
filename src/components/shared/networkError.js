import React, {useEffect} from 'react';
import {View, StyleSheet, Text, ActivityIndicator} from 'react-native';
import {observer, inject} from 'mobx-react';
import {useTranslation} from 'react-i18next';

const NetworkError = ({ThemeStore, LanguageStore}) => {
  const {currentMode} = ThemeStore;
  const {t, i18n} = useTranslation();

  useEffect(() => {
    LanguageStore.Bootstraper();
  }, []);

  const style = StyleSheet.create({
    content: {
      flex: 1,
      backgroundColor: currentMode === 'light' ? '#FF8F00' : '#222E35',
      flexDirection: 'column',
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    eTitle: {
      fontSize: 25,
      fontWeight: '600',
      color: currentMode === 'light' ? '#111b21' : '#d1d7db',
      textAlign: 'center',
      paddingHorizontal: 20,
    },
    eDescription: {
      color: currentMode === 'light' ? '#3b4a54' : '#8696a0',
      textAlign: 'center',
      paddingHorizontal: 20,
      paddingVertical: 5,
    },
  });

  return (
    <>
      <View style={style.content}>
        <View style={style.container}>
          <Text style={style.eTitle}>{t('networkEtitle')}</Text>
          <Text style={style.eDescription}>{t('networkEDescription')}</Text>
        </View>

        <View style={style.loading_content}>
          <View style={style.indicator_content}>
            <ActivityIndicator
              animating={true}
              color={currentMode === 'light' ? '#fff' : '#FF8F00'}
              size={50}
            />
          </View>
          <View style={style.version_content}>
            <Text style={style.version_text}></Text>
          </View>
        </View>
      </View>
    </>
  );
};

export default inject('ThemeStore', 'LanguageStore')(observer(NetworkError));
