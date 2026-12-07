// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Language, TradeSearchHttpQuery } from '@data/poe/schema';
import { Item } from '../../../item';

export interface TradeSearchFilterService {
    add(item: Item, language: Language, query: TradeSearchHttpQuery): void;
}
