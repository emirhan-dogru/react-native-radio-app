import axios from "axios";
import { DataStore } from "../store/Data";
import { getCountryIdbyName } from "../helper/Country";

export const getCountryId = async () => {
    if (await checkCountry()) {
        return DataStore.getCountryId();
    }
    else {
        const countryId = await saveCountry();
        return countryId;
    }
}

const checkCountry = async () => {
    const country = await DataStore.getCountryId();
    if (country === 0) {
        return false;
    }
    else {
        return true;
    }
}

const saveCountry = async () => {
    try {
        const response = await axios.get('https://ifconfig.co/json');
        const countryName = response.data.country;
        const countryId = getCountryIdbyName(countryName)
        DataStore.saveCountryId(countryId);
        return countryId;
    } catch (error) {
        console.error('Ülke adı alınamadı', error);
        DataStore.saveCountryId(27);
        return 27;
    }
}