import React, {useEffect, useState} from 'react';
import {
  Animated,
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Header from './Header';
import {observer, inject} from 'mobx-react';
import {useTranslation} from 'react-i18next';
const {width} = Dimensions.get('window');

const TabBarIndicator = ({state, style, premium}) => {
  const tab_item_width = premium ? width * 0.5 : width * 0.34;
  const [translateValue, setTranslateValue] = useState(
    new Animated.Value(tab_item_width),
  );

  const [itemWidth, setItemWidth] = useState(tab_item_width);

  useEffect(() => {
    slide();
  }, [state]);

  const slide = () => {
    setItemWidth(tab_item_width);
    const toValue = state.index * tab_item_width;
    Animated.timing(translateValue, {
      toValue: toValue,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };
  return (
    <Animated.View
      style={[
        style.tabBarIndicator,
        {width: itemWidth, transform: [{translateX: translateValue}]},
      ]}
    />
  );
};

const TabBar = ({
  state,
  descriptors,
  navigation,
  position,
  ThemeStore,
  DataStore,
}) => {
  const {i18n} = useTranslation();
  const {currentMode} = ThemeStore;
  const premium = DataStore.premium;
  const tab_item_width = premium ? width * 0.5 : width * 0.34;

  if (state.index === 2) {
    navigation.navigate('Paywall', {TabbarRef: true});
  }

  const style = StyleSheet.create({
    tabBarIndicator: {
      position: 'absolute',
      borderBottomColor: currentMode === 'dark' && '#FF8F00',
      borderBottomWidth: 3,
      bottom: 0,
    },
  });

  return (
    <>
      <Header />
      <View style={{flexDirection: 'row'}}>
        {state.routes.map((route, index) => {
          const {options} = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              // The `merge: true` option makes sure that the params inside the tab screen are preserved
              navigation.navigate({name: route.name, merge: true});
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const inputRange = state.routes.map((_, i) => i);
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0)),
          });

          let currentName = '';

          if (route.name === 'HomeIndex') {
            i18n.language === 'tr'
              ? (currentName = 'Ana sayfa')
              : (currentName = 'Homepage');
          }
          if (route.name === 'Premium') {
            i18n.language === 'tr'
              ? (currentName = 'Premium')
              : (currentName = 'Premium');
          }
          if (route.name === 'Favorite') {
            i18n.language === 'tr'
              ? (currentName = 'Favoriler')
              : (currentName = 'Favorites');
          }

          const style = StyleSheet.create({
            btn: {
              width: tab_item_width,
              alignItems: 'center',
              justifyContent: 'center',
              paddingBottom: 5,
              height: 40,
              backgroundColor: currentMode === 'light' ? 'white' : '#222E35',
            },
            text: {
              fontFamily: 'Roboto-Medium',
              color: currentMode === 'light' ? 'gray' : '#fdb456',
              //fontWeight: 'bold',
            },
            focused_text: {
              fontFamily: 'Roboto-Medium',
              color: currentMode === 'light' ? '#000' : '#FF8F00',
            },
          });

          return (
            <TouchableOpacity
              key={route.name}
              accessibilityRole="button"
              accessibilityState={isFocused ? {selected: true} : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={style.btn}>
              <Animated.Text
                style={isFocused ? style.focused_text : style.text}>
                {currentName}
              </Animated.Text>
            </TouchableOpacity>
          );
        })}
        <TabBarIndicator state={state} style={style} premium={premium} />
      </View>
    </>
  );
};

export default inject('ThemeStore', 'DataStore')(observer(TabBar));
