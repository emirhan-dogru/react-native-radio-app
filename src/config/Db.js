import {firebase} from '@react-native-firebase/database';
const reference = firebase.app().database(
  // 'https://radioapp-bbf71-default-rtdb.europe-west1.firebasedatabase.app/',
  'https://radiofm-test-default-rtdb.firebaseio.com',
);

export default reference;
