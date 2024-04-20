import notifee, { AndroidBadgeIconType, AndroidColor, AndroidImportance, AndroidStyle, AndroidVisibility, RepeatFrequency, TimeUnit, TriggerType } from '@notifee/react-native';
import i18n from "i18next";
import { Color } from "../GlobalStyles";
import { DataStore } from "../store/Data";

export const NotificationService = async () => {
    const chanell = await DataStore.getLastChanell();

    if (chanell.radio_name === 'undefined' || typeof chanell.radio_name === 'undefined' || chanell.radio_name === '') {
        emptyMessage();
    }
    else {
        onDailyMessage(chanell);
    }
    onDiscoverMessage();
}



export const onDailyMessage = async (chanell) => {

    notifee.getTriggerNotificationIds().then(ids => {
        if (ids.includes("emptyNotification")) {
            notifee.cancelTriggerNotification("emptyNotification")
        }
    });

    const { radio_name , radio_image } = chanell;
    const chanellName = radio_name;

    await notifee.requestPermission()

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
        id: 'daily',
        name: 'Radio Channel',
        visibility: AndroidVisibility.PUBLIC,
        importance: AndroidImportance.HIGH,
        vibration: true,
        vibrationPattern: [300, 500],
        lights: true,
        badge: true
    });

    const date = new Date(Date.now());
    date.setHours(14);
    date.setMinutes(20);

    const trigger = {
        type: TriggerType.INTERVAL,
        interval: 2,
        timeUnit: TimeUnit.DAYS,
        alarmManager: {
            allowWhileIdle: true,
        },
    };

    await notifee.createTriggerNotification(
        {
            id: 'dailyNotification',
            title: i18n.t('notifications.radio.title', { chanellName }),
            body: i18n.t('notifications.radio.description', { chanellName }),
            android: {
                channelId,
                importance: AndroidImportance.HIGH,
                smallIcon: 'ic_stat_name',
                color: Color.primaryColor,
                largeIcon: radio_image,
                badge: true,
                badgeIconType: AndroidBadgeIconType.LARGE,
                pressAction: {
                    id: 'default',
                },
            },
        },
        trigger,
    );
  
}

const emptyMessage = async () => {



    await notifee.requestPermission()

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
        id: 'dailyEmpty',
        name: 'Default Channel',
        visibility: AndroidVisibility.PUBLIC,
        importance: AndroidImportance.HIGH,
        vibration: true,
        vibrationPattern: [300, 500],
        lights: true,
        badge: true
    });


    const trigger = {
        type: TriggerType.INTERVAL,
        interval: 2,
        timeUnit: TimeUnit.DAYS,
        alarmManager: {
            allowWhileIdle: true,
        },
    };

    await notifee.createTriggerNotification(
        {
            id: 'emptyNotification',
            title: i18n.t('notifications.empty.title'),
            body: i18n.t('notifications.empty.description'),
            android: {
                channelId,
                importance: AndroidImportance.HIGH,
                smallIcon: 'ic_stat_name',
                color: Color.primaryColor,
                badge: true,
                badgeIconType: AndroidBadgeIconType.LARGE,
                pressAction: {
                    id: 'default',
                },
            },
        },
        trigger,
    );
}

const onDiscoverMessage = async () => {



    await notifee.requestPermission()

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
        id: 'dailyDiscover',
        name: 'Session Channel',
        visibility: AndroidVisibility.PUBLIC,
        importance: AndroidImportance.HIGH,
        vibration: true,
        vibrationPattern: [300, 500],
        lights: true,
        badge: true
    });


    const trigger = {
        type: TriggerType.INTERVAL,
        interval: 1,
        timeUnit: TimeUnit.DAYS,
        alarmManager: {
            allowWhileIdle: true,
        },
    };

    await notifee.createTriggerNotification(
        {
            id: 'discoverNotification',
            title: i18n.t('notifications.discover.title'),
            body: i18n.t('notifications.discover.description'),
            android: {
                channelId,
                importance: AndroidImportance.HIGH,
                smallIcon: 'ic_stat_name',
                color: Color.primaryColor,
                badge: true,
                badgeIconType: AndroidBadgeIconType.LARGE,
                pressAction: {
                    id: 'default',
                },
            },
        },
        trigger,
    );
}





