import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { convertFirstLetterToUpperCase } from '../../helper/helper';
import { inject, observer } from "mobx-react";
import { Color } from "../../GlobalStyles";

const RecentList = ({ item, length, openStream, index , removeItem , PlayerStore  , ThemeStore }) => {
    const theme = ThemeStore.currentMode;

    const style = StyleSheet.create({
        section_item: {
            flexDirection: 'row',
            paddingVertical: 5,
            marginBottom: index === length - 1 && player !== null ? 120 : index === length - 1 && 50,
            paddingHorizontal: 10,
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
            marginLeft: 10,
            justifyContent: 'center',
        },
        description_title: {
            fontFamily: 'Roboto-Bold',
            color: item.radio_id === PlayerStore?.player?.radio_id ? Color.white0 : theme === 'light' ? '#3b4a54' : '#e9edef',
            fontSize: 17,
        },
        description_subtitle: {
            color: item.radio_id === PlayerStore?.player?.radio_id ? Color.white0 : theme === 'light' ? '#3b4a54' : '#8696a0',
            fontSize: 11,
            fontWeight: 'normal',
            marginTop: 2,
        },
        right: {
            justifyContent: 'center',
        },
        close_icon: {
            fontSize: 30,
            color: theme === 'light' ? '#3b4a54' : '#d1d7db',
        },
    });

  

    return (
        <Pressable
            style={style.section_item}
            android_ripple={{ color: '#ccc' }}
            onPress={() => openStream(item , 'recent')}>
            <View style={style.left}>
                <View>
                    <Image
                        style={style.content_image}
                        source={{
                            uri: item.radio_image,
                        }}
                    />
                </View>
                <View style={style.description_area}>
                    <Text style={style.description_title}>{item.radio_name}</Text>
                    <Text style={style.description_subtitle}>
                        {convertFirstLetterToUpperCase(item.country_name)} ⋅
                        {item.country_name.toUpperCase()}
                    </Text>
                </View>
            </View>
            <Pressable
                style={style.right}
                android_ripple={{ color: '#ccc', borderless: true }}
                onPress={() => removeItem(item)}>
                <Icon name="close-outline" style={style.close_icon} />
            </Pressable>
        </Pressable>
    );
};

export default inject('PlayerStore' , 'ThemeStore')(observer(RecentList));