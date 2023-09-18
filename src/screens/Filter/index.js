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
import {firebase} from '@react-native-firebase/database';
import {observer, inject} from 'mobx-react';
import SearchBox from '../../components/FilterSearchBox';

const Index = props => {
  const [data, setData] = useState([]);

  const reference = firebase
    .app()
    .database(
      'https://radioapp-bbf71-default-rtdb.europe-west1.firebasedatabase.app/',
    );

  useEffect(() => {
    reference.ref('/data').on('value', snapshot => {
      var data = [];
      snapshot.forEach(item => {
        data.push(item.val());
      });
      setData(data);
    });
  }, []);

  const openStream = item => {
    props.PlayerStore.savePlayer(item.name, item.url);
  };

  return (
    <View style={style.content}>
      <View style={style.container}>
        <SearchBox />

        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          <View style={style.section}>
            <View style={style.section_header}>
              <Text style={style.section_title}>Hepsine Gözat</Text>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'tomato'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'blue'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'green'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'orange'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      Kral Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  content: {
    backgroundColor: '#121212',
    flex: 1,
  },
  container: {
    paddingHorizontal: 10,
  },

  section: {
    //paddingVertical: 20,
  },
  section_header: {
    paddingBottom: 20,
    paddingHorizontal: 5,
  },
  section_title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
  },

  section_content: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  section_content_item: {
    paddingHorizontal: 5,
    flex: 1,
    width: '100%',
  },
  category_btn: {
    borderRadius: 5,
    height: 70,
  },
  category_content: {
    flexDirection: 'row',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // left: {
  //   flex: 1.8,
  //   alignItems: 'flex-start',
  //   justifyContent: 'flex-start',
  //   //
  // },

  // right: {
  //   flex: 2,
  //   alignItems: 'flex-start',
  //   justifyContent: 'flex-start',
  //   //   backgroundColor: 'blue',
  //   paddingTop: 10,
  //   paddingLeft: 10,
  // },

  section_content_info: {
    paddingVertical: 10,
  },
  section_content_item_title: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 21,
  },

  section_content_item_description: {
    color: '#6a6a6a',
    fontWeight: '700',
    fontSize: 13,
  },

  recommend_you_section_content_image: {
    borderRadius: 20,
  },
  section_content_item_category_title: {
    color: '#1FDF64',
    paddingBottom: 3,
    fontWeight: '500',
    fontSize: 11,
  },
});

export default inject('PlayerStore')(observer(Index));
