import axios from "axios";
import { DataStore } from "../store/Data";
import { FIREBASE_KEY } from "../env";
import { getCountryId } from "../middleware/Country";


export const DataServices = async () => {
    try {
        DataStore.getFavorites();
        const country_id = await getCountryId();
        const response = await axios.get(`${FIREBASE_KEY}/category/${country_id}/stations.json`);
        const data = Object.values(response.data);
        DataStore.homepageChanells = data.map(station => ({
            ...station,
            isFavorite: false,
            isSelected: false
          }));
          return { success: true }; 
    } catch (error) {
        console.log('Veri alınamadı:', error);
        return { success: false, error };
    }
}

