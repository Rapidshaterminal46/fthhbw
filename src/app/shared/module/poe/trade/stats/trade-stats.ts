// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface TradeStatGroup {
    name: string;
    items: TradeStat[];
}

export interface TradeStat {
    id: string;
    type: string;
    text: string;
    option?: {
        options?: {
            id: string,
            text: string
        }[]
    };
}
