import AsyncStorage from '@react-native-async-storage/async-storage';
import {observable, action, makeAutoObservable} from 'mobx';

class ThemeStore {
  currentMode = null;

  constructor() {
    makeAutoObservable(this, {
      currentMode: observable,
      Bootstraper: action,
      updateTheme: action,
    });
  }

  async Bootstraper() {
    const theme = await AsyncStorage.getItem('theme');
    if (!theme) {
      this.currentMode = 'light';
    } else {
      this.currentMode = theme;
    }
  }

  async updateTheme(currentMode) {
    await AsyncStorage.setItem('theme', currentMode);
    this.currentMode = await currentMode;
  }
}

const theme = new ThemeStore();
theme.Bootstraper();

export default theme;
