import React, { useMemo } from 'react';
import { View, StyleSheet, Pressable, Image, Text } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { observer, inject } from 'mobx-react';
import LargeBannerAds from '../Ads/LargeBannerAds';
import { Color, FontFamily } from '../../GlobalStyles';
import { convertFirstLetterToUpperCase } from '../../helper/helper';

const RadioList = ({ item, index, length,DataStore, PlayerStore, ThemeStore }) => {
  const theme = ThemeStore.currentMode;
  const style = useMemo(() => StyleSheet.create({
    section_item: {
      flexDirection: 'row',
      paddingTop: 10,
      marginBottom: (index === length - 1 && PlayerStore.player !== null) && 80,
      paddingBottom: 10,
      paddingHorizontal: 15,
      backgroundColor: item.radio_id === PlayerStore?.player?.radio_id ? Color.disabledColor : theme === 'light' ? Color.white0 : '#111B21'
    },
    left: {
      flex: 1,
      flexDirection: 'row',
    },
    content_image: {
      height: 45,
      width: 45,
      borderRadius: 200,
      resizeMode: 'contain',
    },
    description_area: {
      marginLeft: 15,
      justifyContent: 'center',
    },
    description_title: {
      fontFamily: FontFamily.textMBold,
      color: item.radio_id === PlayerStore?.player?.radio_id ? Color.white0 : theme === 'light' ? '#3b4a54' : '#e9edef',
      fontSize: 17,
    },
    description_subtitle: {
      color: item.radio_id === PlayerStore?.player?.radio_id ? Color.white0 : theme === 'light' ? '#3b4a54' : '#8696a0',
      fontFamily: FontFamily.textSRegular,
      fontSize: 11,
      fontWeight: 'normal',
      marginTop: 2,
    },
    right: {
      justifyContent: 'center',
    },
    icon: {
      color: item.radio_id === PlayerStore?.player?.radio_id
        ? Color.white0
        : theme === 'light' ? '#3b4a54' : 'silver'
    },
    active_icon: {
      color: item.radio_id === PlayerStore?.player?.radio_id
        ? Color.white0
        : Color.primaryColor,
    },
  }), [theme, item.radio_id === PlayerStore?.player?.radio_id, PlayerStore.player, index, length]);

  const openStream = () => {
    PlayerStore.savePlayer({ item });
  };

  const isFavorite = DataStore.favoriteChanells.findIndex(channel => channel.radio_id === item.radio_id);

  const advertComponent = () => {
    const adIndices = [7, 24, 40];
    if (adIndices.includes(index)) {
      const unitIds = [
        "ca-app-pub-7806664132415144/7878348142",
        "ca-app-pub-7806664132415144/6204172382",
        "ca-app-pub-7806664132415144/4891090716"
      ];
      const unitId = unitIds[adIndices.indexOf(index)];
      return <LargeBannerAds unitId={unitId} />;
    }
    return null;
  };

  return (
    <>
      {advertComponent()}
      <Pressable
        style={style.section_item}
        android_ripple={{ color: '#ccc' }}
        onPress={openStream}>
        <View style={style.left}>
          <Image
            style={style.content_image}
            source={{ uri: item.radio_image }}
          />
          <View style={style.description_area}>
            <Text style={style.description_title}>{item.radio_name}</Text>
            <Text style={style.description_subtitle}>
              {convertFirstLetterToUpperCase(item.genre)}
            </Text>
          </View>
        </View>
        <Pressable
          style={style.right}
          android_ripple={{ color: '#ccc', borderless: true }}
          onPress={() => DataStore.updateFavorites(item)}>
          <Icon
            name={isFavorite !== -1 ? 'star' : 'star-o'}
            style={isFavorite !== -1 ? style.active_icon : style.icon}
            size={20}
          />
        </Pressable>
      </Pressable>
    </>
  );
};

export default inject('DataStore','PlayerStore', 'ThemeStore')(observer(RadioList));
