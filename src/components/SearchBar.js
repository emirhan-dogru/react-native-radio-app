import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

const style = StyleSheet.create({
  header: {
    marginTop: 15,
    paddingBottom: 10,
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
  },
});

const SearchFilter = () => {
  return (
    <View style={style.header}>
      <View style={style.searchContent}>
        <Icon
          name="arrow-left"
          color={'#fff'}
          style={style.search_icon}
          size={20}
        />

        <TextInput
          style={style.input}
          placeholder="What do you want to listen to?"
          placeholderTextColor={'#ccc'}
        />
      </View>
    </View>
  );
};

export default SearchFilter;
