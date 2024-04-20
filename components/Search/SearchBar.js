import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { ThemeStore } from '../../store/Theme';
import { Color } from '../../GlobalStyles';

const SearchFilter = props => {
  const theme = ThemeStore.currentMode;
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [inputData, setInputData] = useState('');

  const handleSendData = () => {
    // Input alanından alınan veriyi parent componente iletiyoruz
    props.inputData(inputData);
  };

  useFocusEffect(
    React.useCallback(() => {
        return () => {
          setInputData('');
        };
    }, []),
);


  const style = StyleSheet.create({
    header: {
      paddingHorizontal: 15,
      paddingVertical: 15,
    },
    searchContent: {
      flexDirection: 'row'

    },
    search_icon: {
      alignItems: 'center',
      paddingVertical: 10,
      color : '#fff',
    },
    input: {
      fontFamily: 'Roboto-Light',
      backgroundColor: theme === 'light' ? '#f0f2f5' : '#222E35',
      borderTopLeftRadius: 10,
      borderBottomLeftRadius: 10,
      height: 40,
      paddingLeft: 10,
      fontSize: 15,
      fontWeight: 'normal',
      color: theme === 'light' ? '#000' : '#fff',
      flex: 15,
      borderWidth :1,
      borderColor : theme === 'light' ? Color.primaryColor : '#0008'
    },
    searchButton: {
      backgroundColor: theme === 'light' ? Color.primaryColor : '#0008',
      borderLeftWidth : theme !== 'light' ? 1 : 0,
      flex: 2,
      height: 40,
      borderTopRightRadius: 10,
      borderBottomRightRadius: 10,
      justifyContent :'center',
      alignItems :'center'
    }
  });

  return (
    <View style={style.header}>
      <View style={style.searchContent}>
        {/* <Pressable
          style={style.right}
          android_ripple={{color: '#ccc', borderless: true}}
          onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-left"
            color={theme === 'light' ? '#111b21' : '#fff'}
            style={style.search_icon}
            size={20}
          />
        </Pressable> */}

        <TextInput
          value={inputData}
          onChangeText={data => setInputData(data)}
          style={style.input}
          placeholder={t('search.inputPlaceholder')}
          placeholderTextColor={theme === 'light' ? '#667781' : '#8696a0'}
        />
        <Pressable
          style={style.searchButton}
          android_ripple={{ color: '#ccc' }}
          onPress={() => handleSendData()}>
          <Icon
            name="search"
           // color={theme === 'light' ? '#111b21' : '#fff'}
            style={style.search_icon}
            size={20}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default SearchFilter;
