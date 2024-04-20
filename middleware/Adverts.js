import { PremiumStore } from "../store/Premium";
import { AdvertsStore } from "../store/Adverts";


const AdvertsController = (ads_id , customerNumber = 3) => {
        if (PremiumStore.premium === false) {
                AdvertsStore.checkAds(ads_id , customerNumber);
        }       
}

export default AdvertsController;