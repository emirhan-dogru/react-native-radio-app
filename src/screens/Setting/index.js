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
import ChangeLanguageModal from '../../components/setting/ChangeLanguageModal';
import {useTranslation} from 'react-i18next';

const style = StyleSheet.create({
  content: {
    backgroundColor: '#fff',
    //backgroundColor: '#CFD8DC',
    flex: 1,
  },
  container: {
    //paddingHorizontal: 10,
  },
  setting_content: {},
  setting_container: {},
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
    paddingVertical: 10,
  },
  setting_content_title: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
  },
  setting_content_description: {
    paddingTop: 2,
    fontSize: 13,
    color: '#ccc',
  },
});

const Index = props => {
  const {t} = useTranslation();
  const [isVisiableChangeColorModal, setVisiableChangeColorModal] =
    useState(false);
  const [isVisiableChangeLanguageModal, setVisiableChangeLanguageModal] =
    useState(false);

  return (
    <>
      <View style={style.content}>
        <Header />
        <View style={style.container}>
          <View>
            <View style={style.setting_container}>
              <View style={style.setting_content_header}>
                <Text style={style.setting_content_header_title}>
                  {t('setting.title')}
                </Text>
              </View>
              <View style={style.setting_content_center}>
                <TouchableOpacity
                  style={style.setting_content_item}
                  onPress={() => setVisiableChangeColorModal(true)}>
                  <Text style={style.setting_content_title}>
                    {t('setting.darkModeBtn')}
                  </Text>
                  <Text style={style.setting_content_description}>
                    Sistem varsayılanı
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={style.setting_content_item}
                  onPress={() => setVisiableChangeLanguageModal(true)}>
                  <Text style={style.setting_content_title}>
                    {t('setting.languageModeBtn')}
                  </Text>
                  <Text style={style.setting_content_description}>
                    Türkçe (cihaz dili)
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={style.contact_container}>
              <View style={style.setting_content_header}>
                <Text style={style.setting_content_header_title}>
                  {t('setting.contact.title')}
                </Text>
              </View>
              <View style={style.setting_content_center}>
                <TouchableOpacity
                  style={style.setting_content_item}
                  onPress={() => setVisiableChangeColorModal(true)}>
                  <Text style={style.setting_content_title}>
                    {t('setting.contact.contactUsLabel')}
                  </Text>
                  <Text style={style.setting_content_description}>
                    {t('setting.contact.contactUsDescription')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={style.setting_content_item}
                  onPress={() => setVisiableChangeLanguageModal(true)}>
                  <Text style={style.setting_content_title}>
                    {t('setting.contact.instagramTitle')}
                  </Text>
                  <Text style={style.setting_content_description}>
                    {t('setting.contact.instagramDescription')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={style.setting_content_item}
                  onPress={() => setVisiableChangeLanguageModal(true)}>
                  <Text style={style.setting_content_title}>
                    {t('setting.contact.termsTitle')}
                  </Text>
                  <Text style={style.setting_content_description}>
                    {t('setting.contact.termsDescription')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={style.setting_content_item}
                  onPress={() => setVisiableChangeLanguageModal(true)}>
                  <Text style={style.setting_content_title}>
                    {t('setting.contact.privacyTitle')}
                  </Text>
                  <Text style={style.setting_content_description}>
                    {t('setting.contact.privacyDescription')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={style.contact_container}>
              <View style={style.setting_content_header}>
                <Text style={style.setting_content_header_title}>
                  {t('setting.app.title')}
                </Text>
              </View>
              <View style={style.setting_content_center}>
                <TouchableOpacity
                  style={style.setting_content_item}
                  onPress={() => setVisiableChangeColorModal(true)}>
                  <Text style={style.setting_content_title}>
                    {t('setting.app.versionTitle')}
                  </Text>
                  <Text style={style.setting_content_description}>
                    {t('setting.app.versionDescription')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
      <ChangeColorModal
        isOpen={isVisiableChangeColorModal}
        closeModal={() => setVisiableChangeColorModal(false)}
      />
      <ChangeLanguageModal
        isOpen={isVisiableChangeLanguageModal}
        closeModal={() => setVisiableChangeLanguageModal(false)}
      />
    </>
  );
};

export default inject('PlayerStore')(observer(Index));
