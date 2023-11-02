import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';

const SearchFilter = props => {
  const theme = props.ThemeStore.currentMode;
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [inputData, setInputData] = useState('');

  const handleSendData = data => {
    // Input alanından alınan veriyi parent componente iletiyoruz
    setInputData(data);
    props.inputData(data);
  };

  const style = StyleSheet.create({
    header: {
      paddingHorizontal: 15,
      paddingVertical: 15,
    },
    searchContent: {
      flexDirection: 'row',
    },
    search_icon: {
      alignItems: 'center',
      paddingVertical: 10,
    },
    input: {
      fontFamily: 'Roboto-Light',
      marginLeft: 15,
      backgroundColor: theme === 'light' ? '#f0f2f5' : '#222E35',
      flex: 1,
      height: 40,
      borderRadius: 10,
      paddingLeft: 10,
      fontSize: 15,
      fontWeight: 'normal',
      color: theme === 'light' ? '#000' : '#fff',
    },
  });

  return (
    <View style={style.header}>
      <View style={style.searchContent}>
        <Pressable
          style={style.right}
          android_ripple={{color: '#ccc', borderless: true}}
          onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-left"
            color={theme === 'light' ? '#111b21' : '#fff'}
            style={style.search_icon}
            size={20}
          />
        </Pressable>

        <TextInput
          value={inputData}
          onChangeText={data => handleSendData(data)}
          style={style.input}
          placeholder={t('search.inputPlaceholder')}
          placeholderTextColor={theme === 'light' ? '#667781' : '#8696a0'}
        />
      </View>
    </View>
  );
};

export default inject('ThemeStore')(observer(SearchFilter));
