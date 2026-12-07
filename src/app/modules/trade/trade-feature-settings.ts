// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { FeatureSettings } from '@app/feature';

export enum TradeLayout {
    TopToBottom,
    BottomToTop
}

export enum TradeFilter {
    IncomingOutgoing,
    Incoming
}

export interface TradeFeatureSettings extends FeatureSettings {
    tradeEnabled: boolean;
    tradeLeaveParty: boolean;
    tradeMessageWait: string;
    tradeMessageStillInterested: string;
    tradeMessageItemGone: string;
    tradeMessageThanks: string;
    tradeWindowPinned: boolean;
    tradeStashFactor: {
        [key: string]: number
    };
    tradeStashFolder: {
        [key: string]: boolean
    };
    tradeSoundEnabled: boolean;
    tradeSoundVolume: number;
    tradeSound: string;
    tradeFilter: TradeFilter;
    tradeLayout: TradeLayout;
    tradeHeight: number;
}
