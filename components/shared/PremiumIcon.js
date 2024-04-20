import React from "react";
import { StyleSheet, Text } from "react-native";
import { inject, observer } from "mobx-react";
import { Color } from "../../GlobalStyles";
import { useTranslation } from "react-i18next";

const PremiumIcon = ({top = 0 , right = 0 , ThemeStore, PremiumStore }) => {

  const { t } = useTranslation();
    const theme = ThemeStore.currentMode;
    const { premium } = PremiumStore

    const style = StyleSheet.create({
        proIcon: {
            zIndex: 100,
            position: 'absolute',
            right,
            top,
            backgroundColor: Color.primaryColor,
            color: theme === 'light' ? '#fff' : '#0008',
            borderRadius: 5,
            padding: 2,
            fontFamily: 'Roboto-Medium',
            fontSize: 9,
            fontWeight : 'bold',
            paddingHorizontal: 5,
        }
    })

    return (<>
        {!premium && <Text style={style.proIcon}>{t('PremiumIconTitle')}</Text>}
    </>)
}

export default inject(
    'ThemeStore',
    'PremiumStore',
)(observer(PremiumIcon));