// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export enum TradeMessageAction {
    Invite = 'invite',
    Wait = 'wait',
    ItemGone = 'item-gone',
    Resend = 'resend',
    Interested = 'interested',
    Trade = 'trade',
    ItemHighlight = 'item-highlight',
    Whisper = 'whisper',
    Finished = 'finished',
    Hideout = 'hideout',
    Whois = 'whois'
}

export interface TradeMessageActionState {
    [action: string]: boolean;
}
