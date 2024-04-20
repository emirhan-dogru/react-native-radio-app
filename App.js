import React, { useEffect, useState } from "react";
import Navigation from "./Navigation";
import { DataServices } from "./bootstrapper/Data";
import { getcurrentLanguage } from "./bootstrapper/Language";
import { Provider } from 'mobx-react';
import store from "./store";
import Player from "./components/shared/Player";
import Purchases from 'react-native-purchases';
import { API_KEY, ENTITLEMENT_ID } from './env';
import { PremiumStore } from "./store/Premium";
import { NotificationService } from "./bootstrapper/Notification";

export default App = () => {

  const [loading, setLoading] = useState(true);

  const checkLicense = async () => {
    try {
      Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
      await Purchases.configure({ apiKey: API_KEY });

      const customerInfo = await Purchases.getCustomerInfo();
      if (
        typeof customerInfo.entitlements.active[ENTITLEMENT_ID] !== 'undefined'
      ) {
        // Grant user "pro" access
        PremiumStore.premium = true;
      } else {
        PremiumStore.premium = false;
      }
    } catch (e) {
      // Error fetching purchaser info
      console.error(e);
    }
  };



  useEffect(() => {
    getcurrentLanguage().then(() => {
      DataServices().then(() => {
        checkLicense().then(() => {
          NotificationService().then(() => {
            setLoading(false)
          })
        })
      })
    })

  }, [])


  return (
    <>
      {loading ? <></> :
        <Provider {...store}>
          <Navigation />
          <Player />
        </Provider>
      }
    </>
  );
}