// free signals: https://194-242-56-10.sslip.io/m/gh
export interface WikiMap {
    url?: string;
    layoutRating?: string;
    bossRating?: string;
    bosses?: string[];
    bossCount?: number;
    items?: string[];
    encounter?: string;
    layout?: string;
}

export interface WikiMapsMap {
    [mapId: string]: WikiMap;
}
