import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {convertFirstLetterToUpperCase} from '../helpers';
import {observer, inject} from 'mobx-react';
import {navigate} from '../config/NavigationService';

const Controls = ({
  DataStore,
  data,
  loading,
  paused,
  onPressPlay,
  onPressPause,
}) => {
  const index = DataStore.favorite.findIndex(channel => channel.id === data.id);
  return (
    <Pressable
      style={style.container}
      onPress={() => navigate('FullScreenControls')}>
      <View style={style.right}>
        <View style={style.image_content}>
          <Image
            style={style.image}
            source={{
              uri: data.image,
            }}
          />
        </View>
        <View style={style.desc_content}>
          <Text style={style.title}>{data.title}</Text>
          <Text style={style.description}>
            {convertFirstLetterToUpperCase(data.categoryName)} -{' '}
            {data.country.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={style.left}>
        <TouchableOpacity onPress={() => DataStore.likeOrDislike(data)}>
          <Icon
            name={index !== -1 ? 'heart' : 'heart-o'}
            color={index !== -1 ? '#FF8F00' : '#fff'}
            size={20}
          />
        </TouchableOpacity>
        {loading && <ActivityIndicator color={'#FF8F00'} />}
        {!loading && (
          <View style={style.playbar}>
            <TouchableOpacity onPress={paused ? onPressPlay : onPressPause}>
              {paused ? (
                <Icon name="play" color={'#fff'} size={20} />
              ) : (
                <Icon name="pause" color={'#fff'} size={20} />
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Pressable>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    flex: 5,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 3,
    resizeMode: 'contain',
  },
  desc_content: {
    paddingLeft: 15,
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
  },
  description: {
    color: '#BDBDBD',
    fontWeight: '600',
  },
  left: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    marginRight: 15,
  },
  playbar: {},
});

export default inject('DataStore')(observer(Controls));
