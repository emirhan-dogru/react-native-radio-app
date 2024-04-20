import { makeAutoObservable } from 'mobx'

class Premium {

    premium = false;

    constructor() {
        makeAutoObservable(this);
    }

    setPremium(bool) {
        this.premium = bool;
    }
    
}

export const PremiumStore = new Premium();