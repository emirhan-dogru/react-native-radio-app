import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {convertFirstLetterToUpperCase} from '../helpers';

const Controls = ({
  title,
  categoryName,
  loading,
  image,
  categoryCountry,
  paused,
  onPressPlay,
  onPressPause,
}) => {
  return (
    <View style={style.container}>
      <View style={style.right}>
        <View style={style.image_content}>
          <Image
            style={style.image}
            source={{
              uri: image,
            }}
          />
        </View>
        <View style={style.desc_content}>
          <Text style={style.title}>{title}</Text>
          <Text style={style.description}>
            {convertFirstLetterToUpperCase(categoryName)} -
            {categoryCountry.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={style.left}>
        <View>
          <Icon name="heart-o" color={'#fff'} size={20} />
        </View>
        {loading && <ActivityIndicator />}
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
    </View>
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
  },
  desc_content: {
    paddingLeft: 15,
    justifyContent: 'center',
    alignItems: 'center',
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

export default Controls;
