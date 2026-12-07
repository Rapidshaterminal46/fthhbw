// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export enum StashPriceTagType {
    Exact = '~price',
    Negotiable = '~b/o'
}

export interface StashPriceTag {
    amount: number;
    currency: string;
    type?: StashPriceTagType;
    count?: number;
}
