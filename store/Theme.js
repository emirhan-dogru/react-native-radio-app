import AsyncStorage from '@react-native-async-storage/async-storage';
import { observable, action, makeAutoObservable } from 'mobx';
import { Appearance } from 'react-native';

class Theme {
  currentMode = null;

  constructor() {
    makeAutoObservable(this, {
      changeTheme: action
    })
  }

  changeTheme = (theme) => {
    this.currentMode = theme
  }

  saveCurrentThemeName = async(mode) => {
    try {
      await AsyncStorage.setItem("currentMode", mode);
    } catch (error) {
      console.log('Error storing value: ', error);
    }
  }

  getCurrentThemeName = async () => {
    try {
      const currentMode = await AsyncStorage.getItem("currentMode");
      if (currentMode === null || currentMode === undefined || currentMode === '' || currentMode === 'system') {
        Appearance.setColorScheme(null);
        this.saveCurrentThemeName("system");
        return 'system';
      } else {
        Appearance.setColorScheme(currentMode);
        return currentMode;
      }
    } catch (error) {
      console.error('Error fetching current theme:', error);
      return ''; // Hata durumunda varsayılan değeri döndür
    }
  }
}

export const ThemeStore = new Theme();
