import React, { useEffect, useMemo, useState } from "react"
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { Color, FontFamily, FontSize } from "../GlobalStyles"
import IonIcon from 'react-native-vector-icons/Ionicons'
import { useTranslation } from 'react-i18next';
import { SendMail } from "../env"
import ConnectionModal from "../components/shared/ConnectionModal"
import {observer, inject} from 'mobx-react';
import Adverts from "../middleware/Adverts";
import { PlayerStore } from "../store/Player";


const Message = ({ navigation , ThemeStore }) => {

    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            PlayerStore.hideBar();
            Adverts("ca-app-pub-7806664132415144/5106713130");
        });
        return unsubscribe;
    }, [navigation]);

    const [buttonDisabled, setButtonDisabled] = useState(true)
    const theme = ThemeStore.currentMode;
    const styles =  StyleSheet.create({
        content: {
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'space-between'
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingHorizontal: 15,
            paddingTop: 15,
            paddingBottom: 10,
            backgroundColor : theme === 'light' ? '#fff' : Color.darkPrimaryColor
        },
        backButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center'
        },

        backIcon: {
            textAlign: 'center',
            fontSize: FontSize.size_13xl,
            color: theme === 'light' ? '#000' : '#fff',
            fontFamily: FontFamily.circularStd,
        },
        headerTitle: {
            marginLeft: 20,
            fontSize: FontSize.size_5xl,
            fontFamily: FontFamily.circularStd,
            color: theme === 'light' ? '#000' : '#fff',
            textTransform: 'uppercase'
        },
        messageContent: {
            //marginTop: 10,
            flex: 10,
            flexDirection: 'column',
            justifyContent: 'space-around',
            backgroundColor : theme === 'light' ? '#0001' : Color.darkSecondaryColor,

        },
        bottomContent : {
            backgroundColor : theme === 'light' ? '#0001' : Color.darkSecondaryColor,
        },
        btnContent: {
            paddingHorizontal: 15,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 5,
            height: 50,
            marginVertical: 20,
            marginHorizontal: 15,
        },

        btnText: {
            color: '#fff',
            fontSize: FontSize.size_5xl,
            fontFamily: FontFamily.circularStd,
            textAlign: 'center',
        },

        textArea: {
            width: '100%',
            height: '100%',
            padding: 10,
            textAlignVertical: 'top',
            fontFamily: FontFamily.textSRegular,
            color: theme === 'light' ? '#000' : '#fff',
            fontSize: 15,
            backgroundColor: '#0001',
        },

        container: {
            flex: 1,
            justifyContent: 'center'
        },
    })

    const [description, setDescription] = useState("")


    const { t, i18n } = useTranslation();

    const sendReport = () => {
        if (description.length > 0 && description.trim() !== "") {
                SendMail(t('message.mailTitle'), description)
                setDescription("")
        }
    }

    useEffect(() => {
        if (description.length > 0 && description.trim() !== "") {
            setButtonDisabled(false)
        }
        else {
            setButtonDisabled(true)
        }
    }, [description])

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "android" ? "height" : "padding"}
            keyboardVerticalOffset={Platform.OS === "android" ? 0 : 0}
        >
            <View style={styles.content}>
                <View style={styles.header}>
                    <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                        <IonIcon name={'arrow-back'} style={styles.backIcon} />
                    </Pressable>
                    <Text style={styles.headerTitle}>{ t('message.title') }</Text>
                </View>
                <View style={styles.messageContent}>
                    <TextInput
                        selectionColor={'#2282bf'}
                        style={styles.textArea}
                        multiline={true}
                        placeholder={ t('message.placeholder') }
                        placeholderTextColor="gray"
                        numberOfLines={15}
                        onChangeText={(text) => setDescription(text)}
                        value={description} />
                </View>
                <View style={styles.bottomContent}>
                <Pressable style={[styles.btnContent, { backgroundColor: buttonDisabled ? Color.disabledColor : Color.primaryColor }]} disabled={buttonDisabled} onPress={sendReport}>
                    <Text style={styles.btnText}>{ t('message.sendButton') }</Text>
                </Pressable>
                </View>
            </View>

            <ConnectionModal />
        </KeyboardAvoidingView>
    )
}

export default inject(
    'ThemeStore',
  )(observer(Message));