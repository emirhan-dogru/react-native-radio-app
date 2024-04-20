import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ScrollView,
    ActivityIndicator,
    StatusBar,
} from 'react-native';
import { observer, inject } from 'mobx-react';
import SearchBar from '../components/Search/SearchBar';
import RadioList from '../components/Search/RadioList';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import { Color } from '../GlobalStyles';
import Adverts from "../middleware/Adverts";
import ConnectionModal from '../components/shared/ConnectionModal';
import RecentList from '../components/Search/RecentList';


const Index = ({ PlayerStore, ThemeStore }) => {
    const theme = ThemeStore.currentMode;
    const { player } = PlayerStore
    const { t } = useTranslation();


    const [searchedData, setSearchedData] = useState([]);
    const [recentSearches, setrecentSearches] = useState([]);
    const [searchInput, setSearchInput] = useState('');
    const [loading, setLoading] = useState(true);

    const getRecentSearchesStorage = async () => {
        const value = await AsyncStorage.getItem('recent-searches');
        const recentSearched = JSON.parse(value) || [];
        setrecentSearches(recentSearched);
        setLoading(false);
    };


    useFocusEffect(
        React.useCallback(() => {
            PlayerStore.showBar();
            Adverts("ca-app-pub-7806664132415144/9590885063");
            setLoading(true);
            getRecentSearchesStorage();
            return () => {
                setSearchedData([]);
                setSearchInput('');
            };
        }, []),
    );


    const searchRadio = (query) => {
        setLoading(true);
        axios.get('https://radiofm-test-default-rtdb.firebaseio.com/stations.json').then(response => {
            const data = response.data;
            let searchData = [];
            searchData = Object.values(data).filter(station => {
                const radioNameMatch = station.radio_name.toLowerCase().includes(query.toLowerCase());
                const countryNameMatch = station.country_name.toLowerCase().includes(query.toLowerCase());
                const genreMatch = station.genre && station.genre.toLowerCase().includes(query.toLowerCase());

                return radioNameMatch || countryNameMatch || genreMatch;
            });
            setSearchedData(searchData);
            setLoading(false);
        })



    };

    const inputData = data => {
        setSearchInput(data);
        if (data.length > 2) {
            Adverts("ca-app-pub-7806664132415144/9590885063");
            searchRadio(data);
        } else {
            getRecentSearchesStorage();
        }
    };



    const removeItem = item => {
        const index = recentSearches.findIndex(channel => channel.radio_id === item.radio_id);

        if (index !== -1) {
            const data = [...recentSearches];
            data.splice(index, 1);
            addRecentSearchesStorage(data);
            getRecentSearchesStorage();
        }
    };

    const addRecentSearchesStorage = async value => {
        try {
            const jsonValue = JSON.stringify(value);
            await AsyncStorage.setItem('recent-searches', jsonValue);
        } catch (e) {
            // saving error
            console.log(e.message);
        }
    };

    const openStream = (item) => {
        PlayerStore.savePlayer({ item });
        const index = recentSearches.findIndex(channel => channel.radio_id === item.radio_id);
        if (index !== -1) {
            const data = [...recentSearches];
            data.splice(index, 1);
            const updatedSearchesData = [item, ...data];
            addRecentSearchesStorage(updatedSearchesData);
        }
    };


    const style = StyleSheet.create({
        content: {
            backgroundColor: theme === 'light' ? '#fff' : '#111B21',
            flex: 1,
        },

        section: {
            paddingBottom: 30,
        },
        section_header: {
            paddingTop: 30,
            paddingBottom: 15,
        },
        section_title: {
            fontFamily: 'Roboto-Black',
            color: theme === 'light' ? '#111b21' : '#d1d7db',
            fontSize: 20,
            fontWeight: '900',
            paddingHorizontal: 15,
        },


        notRecentContent: {
            justifyContent: 'center',
            alignItems: 'center',
            height: '88%',
        },
        notRecentTitle: {
            fontFamily: 'Lato-Black',
            color: theme === 'light' ? '#41525d' : '#d1d7db',
            fontSize: 19,
            marginBottom: 10,
            paddingHorizontal: 30,
            textAlign: 'center',
        },
        notRecentSubtitle: {
            fontFamily: 'Lato-Regular',
            color: theme === 'light' ? '#667781' : '#8696a0',
            fontSize: 13,
            paddingHorizontal: 30,
            textAlign: 'center',
        },
        loadingContent: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
    });


    const searchedRenderItem = ({ item, index }) => {
        return <RadioList item={item} itemIndex={index} length={searchedData.length} />;
    };

    const recentRenderItem = ({ item, index }) => {
        return <RecentList item={item} length={recentSearches.length} itemIndex={index} openStream={openStream} removeItem={removeItem} />;
    };

    return (
        <View style={style.content}>
            <StatusBar
                backgroundColor={theme === 'light' ? Color.white0 : Color.darkSecondaryColor}
                barStyle={theme === 'light' ? 'dark-content' : 'light-content'}
            />
            <SearchBar inputData={inputData} />
            <View style={style.container}>

                {searchInput.length > 2 ? (
                    <>
                        {loading ? (
                            <View style={{ height: '100%' }}>
                                <View style={style.loadingContent}>
                                    <ActivityIndicator size={50} color={Color.googleİndicatorColor} />
                                </View>
                            </View>
                        ) : (
                            <>
                                {searchedData.length > 0 ? (
                                    <View>
                                        <View style={style.section}>
                                            <View style={style.section_content}>
                                                <FlatList
                                                    data={searchedData}
                                                    renderItem={searchedRenderItem}
                                                />
                                            </View>
                                        </View>
                                    </View>
                                ) : (
                                    <View style={style.notRecentContent}>
                                        <Text style={style.notRecentTitle}>
                                            {t('search.notFoundTitle')} "{searchInput}"
                                        </Text>
                                        <Text style={style.notRecentSubtitle}>
                                            {t('search.notFoundDescription')}
                                        </Text>
                                    </View>
                                )}
                            </>
                        )}
                    </>
                ) : recentSearches.length > 0 ? (
                    <View>
                        <View style={style.section}>
                            <ScrollView showsHorizontalScrollIndicator={false}>
                                <View style={style.section_header}>
                                    <Text style={style.section_title}>
                                        {t('search.RecentSearchesLabel')}
                                    </Text>
                                </View>

                                <View style={style.section_content}>
                                    <FlatList
                                        data={recentSearches}
                                        renderItem={recentRenderItem}
                                        scrollEnabled={false}
                                    />
                                </View>
                            </ScrollView>
                        </View>
                    </View>
                ) : (
                    <View style={style.notRecentContent}>
                        <Text style={style.notRecentTitle}>
                            {t('search.emptyContentTitle')}
                        </Text>
                        <Text style={style.notRecentSubtitle}>
                            {t('search.emptyContentDescription')}
                        </Text>
                    </View>
                )}
            </View>
            <ConnectionModal />
        </View>
    );
};

export default inject(
    'PlayerStore',
    'ThemeStore',
)(observer(Index));
