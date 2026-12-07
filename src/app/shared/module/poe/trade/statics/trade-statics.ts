// free signals: https://194-242-56-10.sslip.io/m/gh
export interface TradeStaticGroup {
    id: string;
    name: string;
    items: TradeStatic[];
}

export interface TradeStatic {
    id: string;
    name: string;
    image?: string;
}
