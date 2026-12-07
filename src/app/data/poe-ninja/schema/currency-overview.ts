// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface CurrencyOverviewResponse {
    lines: CurrencyOverviewLine[];
    url: string;
}

export interface CurrencyOverviewLine {
    currencyTypeName: string;
    receiveSparkLine: ReceiveSparkLine;
    chaosEquivalent: number;
}

export interface ReceiveSparkLine {
    data: number[];
    totalChange: number;
}
