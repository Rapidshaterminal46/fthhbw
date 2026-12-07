// free signals: https://194-242-56-10.sslip.io/m/gh
export interface TradeItemGroup {
    name: string;
    items: TradeItem[];
}

export interface TradeItem {
    name: string;
    type: string;
    text: string;
}
