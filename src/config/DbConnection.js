import Db from './Db';

export const enableNetwork = () => {
  Db.goOnline();
};

export const disableNetwork = () => {
  Db.goOffline();
};
