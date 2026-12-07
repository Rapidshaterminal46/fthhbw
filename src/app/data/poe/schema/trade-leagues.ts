// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { TradeHttpResponse } from './trade';

export enum TradeLeaguesHttpLeague {
    Standard = 'Standard',
    Hardcore = 'Hardcore',
}

export interface TradeLeaguesHttpResult {
    id: string;
    text: string;
}

export type TradeLeaguesHttpResponse = TradeHttpResponse<TradeLeaguesHttpResult>;
