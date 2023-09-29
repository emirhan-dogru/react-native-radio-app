import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const style = StyleSheet.create({
  header: {
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  searchContent: {
    flexDirection: 'row',
  },
  search_icon: {
    paddingRight: 15,
    alignItems: 'center',
    paddingTop: 10,
  },
  input: {
    backgroundColor: '#474A45',
    flex: 1,
    height: 40,
    borderRadius: 10,
    paddingLeft: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
});

const SearchFilter = props => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [inputData, setInputData] = useState('');

  const handleSendData = data => {
    // Input alanından alınan veriyi parent componente iletiyoruz
    setInputData(data);
    props.inputData(data);
  };

  return (
    <View style={style.header}>
      <View style={style.searchContent}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-left"
            color={'#fff'}
            style={style.search_icon}
            size={20}
          />
        </TouchableOpacity>

        <TextInput
          value={inputData}
          onChangeText={data => handleSendData(data)}
          style={style.input}
          placeholder={t('search.inputPlaceholder')}
          placeholderTextColor={'#ccc'}
        />
      </View>
    </View>
  );
};

export default SearchFilter;
