import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

const Controls = ({title, loading, paused, onPressPlay, onPressPause}) => {
  return (
    <View style={style.container}>
      <Text style={{fontSize: 15, color: '#fff'}}>{title}</Text>
      {loading && <ActivityIndicator />}
      {!loading && (
        <View>
          <TouchableOpacity onPress={paused ? onPressPlay : onPressPause}>
            <Text style={{fontSize: 15, color: '#fff'}}>
              {paused ? 'Oynat' : 'Durdur'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default Controls;
