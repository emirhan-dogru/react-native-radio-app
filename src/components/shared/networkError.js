import * as React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {observer, inject} from 'mobx-react';
import {useTranslation} from 'react-i18next';

const NetworkError = ({ThemeStore}) => {
  const {currentMode} = ThemeStore;
  const {t} = useTranslation();

  const style = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: currentMode === 'light' ? '#FF8F00' : '#222E35',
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
    <View style={style.container}>
      <Text style={style.eTitle}>{t('networkEtitle')}</Text>
      <Text style={style.eDescription}>{t('networkEDescription')}</Text>
    </View>
  );
};

export default inject('ThemeStore')(observer(NetworkError));
