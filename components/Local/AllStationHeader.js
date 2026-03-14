import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  BackHandler,
  TextInput,
  Pressable,
  Animated,
} from 'react-native';
import Ionicon from 'react-native-vector-icons/Ionicons';
import HeaderItem from '../shared/HeaderItem';
import { Color, FontFamily } from '../../GlobalStyles';
import { useTranslation } from 'react-i18next';


const Header = ({refreshChanells ,setSearchText , title}) => {
const [isSearchVisible, setSearchVisible] = useState(false);
  const searchBarOpacity = useState(new Animated.Value(0))[0];
    const [searchText, setLocalSearchText] = useState("");

  const handleSearchChange = (text) => {
    setLocalSearchText(text);
    setSearchText(text);  // Home'a aktarıyoruz
  };


    useEffect(() => {
      const backAction = () => {
        if (isSearchVisible) {
          hideSearchBar();
          return true;
        }
        return false;
      };
  
      if (!isSearchVisible) {
        handleSearchChange("")
      }
  
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
  
      return () => backHandler.remove();
    }, [isSearchVisible]);

      const hideSearchBar = () => {
        Animated.timing(searchBarOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }).start(() => setSearchVisible(false));
      };

const style = StyleSheet.create({
  header: {
    justifyContent: "center",
    flexDirection: "column",
    paddingTop: 15,
    paddingHorizontal: 15,
    paddingBottom: 15,
    backgroundColor: Color.primaryColor,
    height : 66
  },
  normalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  drawerBar: {
    fontSize: 20,
    color: "#fff",
    paddingVertical: 5,
  },
  contentItem: {
    padding: 3,
  },
  titleContent: {
    marginLeft: 10,
  },
  
  title: {
    color: Color.white0,
    fontFamily: FontFamily.circularStd,
    fontSize: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f2f5",
    paddingHorizontal: 10,
    // paddingVertical: 0,
    borderRadius: 100,
    height : 40,
  },
  searchInput: {
    flex: 1,
    color: "#000",
    fontSize: 16,
    marginLeft: 10,
  },
  backButton: {
    padding: 5,
  },
  searchIcon: {
    fontSize: 22,
    color: "#000",
  },
});

  const goBack = () => {
    refreshChanells(true);
  };
  const { t } = useTranslation();

   const showSearchBar = () => {
      setSearchVisible(true);
      Animated.timing(searchBarOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    };

  return (
      <View style={style.header}>
            {isSearchVisible ? (
              // **Arama Çubuğu Açıkken**
              <Animated.View style={[style.searchContainer, { opacity: searchBarOpacity }]}>
                <Pressable onPress={hideSearchBar} style={style.backButton}>
                  <Ionicon name="arrow-back" style={style.searchIcon} />
                </Pressable>
                <TextInput
                  style={style.searchInput}
                  placeholder={t('search.inputPlaceholder')}
                  placeholderTextColor="#aaa"
                  value={searchText}
                  onChangeText={handleSearchChange}  
                  autoFocus={true}
                  selectionColor={'#000'}
                />
              </Animated.View>
            ) : (
              // **Normal Header İçeriği**
              <View style={style.normalHeader}>
                <View style={style.left}>
                   <Pressable
                                  onPress={() => goBack()}
                                  style={style.contentItem}
                                  android_ripple={{ color: '#ccc', borderless: true }}>
                                  <Ionicon name={'arrow-back'} style={style.drawerBar} />
                                </Pressable>
                  <View style={style.titleContent}>
                    <Text style={style.title}>{title}</Text>
                  </View>
                </View>
                <HeaderItem setSearchVisible={showSearchBar} />
              </View>
            )}
          </View>
  );
};

export default Header;
