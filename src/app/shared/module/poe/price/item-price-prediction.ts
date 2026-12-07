// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export interface ItemPricePredictionResult {
    id: ItemPricePredictionResultId;
    url: string;
    currency: string;
    min: number;
    max: number;
    score: number;
}

export interface ItemPricePredictionResultId {
    leagueId: string;
    content: string;
    currency: string;
    min: number;
    max: number;
}

export enum ItemPricePredictionFeedback {
    Low = 'low',
    Fair = 'fair',
    High = 'high',
}
