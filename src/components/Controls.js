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
import Icon from 'react-native-vector-icons/Ionicons';
import OIcon from 'react-native-vector-icons/Octicons';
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
      onPress={() => {
        DataStore.playerShown = false;
        navigate('FullScreenControls', {
          data,
          loading,
          paused,
          onPressPlay,
          onPressPause,
        });
      }}>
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
          <OIcon
            name={index !== -1 ? 'star-fill' : 'star'}
            color={index !== -1 ? '#FF8F00' : '#fff'}
            size={22}
          />
        </TouchableOpacity>
        {loading && <ActivityIndicator color={'#fff'} />}
        {!loading && (
          <View style={style.playbar}>
            <TouchableOpacity onPress={paused ? onPressPlay : onPressPause}>
              {paused ? (
                <Icon name="play" color={'#fff'} size={25} />
              ) : (
                <Icon name="pause" color={'#fff'} size={25} />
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
    fontFamily: 'Roboto-Bold',
    color: '#fff',
  },
  description: {
    fontFamily: 'Roboto-Light',
    color: '#fff',
  },
  left: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    marginRight: 15,
    alignItems: 'center',
  },
  playbar: {},
});

export default inject('DataStore')(observer(Controls));
