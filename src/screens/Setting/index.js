import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import {observer, inject} from 'mobx-react';
import Header from '../../components/setting/Header';

import ChangeColorModal from '../../components/setting/ChangeColorModal';

const style = StyleSheet.create({
  content: {
    backgroundColor: '#121212',
    //backgroundColor: '#CFD8DC',
    flex: 1,
  },
  container: {
    //paddingHorizontal: 10,
  },
  setting_content: {},
  setting_content_header: {
    backgroundColor: '#BDBDBD',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  setting_content_header_title: {
    color: '#607D8B',
    fontSize: 15,
  },
  setting_content_center: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  setting_content_item: {
    marginBottom: 20,
  },
  setting_content_title: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
  },
  setting_content_description: {
    paddingTop: 2,
    fontSize: 13,
  },
});

const Index = props => {
  const [isVisiableChangeColorModal, setVisiableChangeColorModal] =
    useState(false);

  return (
    <>
      <View style={style.content}>
        <Header />
        <View style={style.container}>
          <View style={style.setting_content}>
            <View style={style.setting_content_header}>
              <Text style={style.setting_content_header_title}>Ayarlar</Text>
            </View>
            <View style={style.setting_content_center}>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={style.setting_content_item}
                onPress={() => setVisiableChangeColorModal(true)}>
                <Text style={style.setting_content_title}>Karanalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </TouchableOpacity>

              <View style={style.setting_content_item}>
                <Text style={style.setting_content_title}>Kranalık Modu</Text>
                <Text style={style.setting_content_description}>
                  Sistem varsayılanı
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      <ChangeColorModal
        isOpen={isVisiableChangeColorModal}
        closeModal={() => setVisiableChangeColorModal(false)}
      />
    </>
  );
};

export default inject('PlayerStore')(observer(Index));
