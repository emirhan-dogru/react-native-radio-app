import React from 'react';
import {observable, action, makeAutoObservable} from 'mobx';

class PlayerStore {
  player = null;

  constructor() {
    makeAutoObservable(this, {
      player: observable,
      savePlayer: action,
      getPlayer: action,
    });
  }

  getPlayer = () => {
    return this.player;
  };

  savePlayer = (name, url) => {
    this.player = {name, url};
  };

  closePlayer = () => {
    this.player = null;
  };
}

export default new PlayerStore();
